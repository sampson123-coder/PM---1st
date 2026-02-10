import { TravelPreferences, TripOption } from "@/types/travel";
import { parseUserRequest } from "./openai/parseRequest";
import { packageTrips } from "./openai/packageTrips";
import { getIATACode } from "./amadeus/locations";
import { searchFlights, FlightSearchParams } from "./amadeus/flights";
import { searchHotelOffers } from "./amadeus/hotels";
import { searchActivities } from "./amadeus/activities";
import { generateCarRentalLink } from "./carRental";
import { buildGoogleFlightsUrl, buildBookingComUrl } from "./utils";
import { AmadeusFlightOffer, AmadeusHotelOffer, AmadeusActivity } from "./amadeus/types";

interface OrchestrationResult {
  trips: TripOption[];
  destinations: string[];
}

// Default origin when none specified — London as a sensible default for demo
const DEFAULT_ORIGIN = {
  city: "London",
  iataCode: "LHR",
};

export async function orchestrateTrips(
  query: string,
  variation: number = 0
): Promise<OrchestrationResult> {
  // Step 1: Parse user query into structured preferences
  const { preferences } = await parseUserRequest(query);

  // Step 2: Resolve origin city
  const originCity = preferences.flights.originCity || DEFAULT_ORIGIN.city;
  const originData = preferences.flights.originCity
    ? await getIATACode(originCity)
    : { ...DEFAULT_ORIGIN, cityName: "London", countryName: "United Kingdom", latitude: 51.47, longitude: -0.4543 };

  if (!originData) {
    throw new Error(`Could not resolve origin city: ${originCity}`);
  }

  // Step 3: Determine destinations to search
  const destinationNames = getDestinations(preferences);

  // Step 4: Search all destinations in parallel
  const destinationResults = await Promise.allSettled(
    destinationNames.map((destName) =>
      searchDestination(destName, preferences, {
        city: originData.cityName || originCity,
        iataCode: originData.iataCode,
      })
    )
  );

  // Collect successful results
  const successfulResults = destinationResults
    .filter(
      (r): r is PromiseFulfilledResult<DestinationSearchResult> =>
        r.status === "fulfilled" && r.value !== null
    )
    .map((r) => r.value);

  if (successfulResults.length === 0) {
    throw new Error(
      "Could not find travel data for any of the requested destinations. Try a different destination."
    );
  }

  // Step 5: Pick the best destination result (the one with the most data)
  const best = successfulResults.reduce((a, b) => {
    const scoreA = (a.flights.length > 0 ? 1 : 0) + (a.hotels.length > 0 ? 1 : 0) + (a.activities.length > 0 ? 1 : 0);
    const scoreB = (b.flights.length > 0 ? 1 : 0) + (b.hotels.length > 0 ? 1 : 0) + (b.activities.length > 0 ? 1 : 0);
    return scoreB > scoreA ? b : a;
  });

  // Step 6: Generate car rental link if needed
  const carRental = preferences.carRental
    ? generateCarRentalLink(
        best.destination.city,
        preferences.dates.departureDate || best.dates.departureDate,
        preferences.dates.returnDate || best.dates.returnDate,
        preferences.budget.level
      )
    : null;

  // Step 7: Build fallback booking URLs
  const flightBookingUrl = buildGoogleFlightsUrl(
    originData.iataCode,
    best.destination.iataCode,
    best.dates.departureDate,
    best.dates.returnDate
  );
  const hotelBookingUrl = buildBookingComUrl(
    best.destination.city,
    best.dates.departureDate,
    best.dates.returnDate,
    preferences.travelers.adults
  );

  // Step 8: Package results with GPT
  const trips = await packageTrips({
    flights: best.flights,
    hotels: best.hotels,
    activities: best.activities,
    carRental,
    destination: {
      city: best.destination.city,
      country: best.destination.country,
      lat: best.destination.lat,
      lng: best.destination.lng,
      iataCode: best.destination.iataCode,
    },
    origin: {
      city: originData.cityName || originCity,
      iataCode: originData.iataCode,
    },
    dates: best.dates,
    activityCount: preferences.activities.count,
    variation,
    flightBookingUrl,
    hotelBookingUrl,
  });

  return {
    trips,
    destinations: successfulResults.map((r) => r.destination.city),
  };
}

function getDestinations(preferences: TravelPreferences): string[] {
  if (preferences.destination.specific) {
    return [preferences.destination.specific];
  }
  if (
    preferences.destination.suggestedDestinations &&
    preferences.destination.suggestedDestinations.length > 0
  ) {
    return preferences.destination.suggestedDestinations;
  }
  // Fallback popular destinations
  return ["Barcelona", "Bangkok", "Cancun"];
}

interface DestinationSearchResult {
  destination: {
    city: string;
    country: string;
    iataCode: string;
    lat: number;
    lng: number;
  };
  dates: {
    departureDate: string;
    returnDate: string;
  };
  flights: AmadeusFlightOffer[];
  hotels: AmadeusHotelOffer[];
  activities: AmadeusActivity[];
}

async function searchDestination(
  destinationName: string,
  preferences: TravelPreferences,
  origin: { city: string; iataCode: string }
): Promise<DestinationSearchResult> {
  // Resolve destination to IATA code
  const destData = await getIATACode(destinationName);
  if (!destData) {
    throw new Error(`Could not resolve destination: ${destinationName}`);
  }

  // Calculate dates
  const { departureDate, returnDate } = resolveDates(preferences);

  // Map cabin class
  const travelClassMap: Record<string, "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST"> = {
    economy: "ECONOMY",
    business: "BUSINESS",
    first: "FIRST",
  };

  // Search flights, hotels, and activities in parallel
  const flightParams: FlightSearchParams = {
    originLocationCode: origin.iataCode,
    destinationLocationCode: destData.iataCode,
    departureDate,
    returnDate,
    adults: preferences.travelers.adults,
    travelClass: travelClassMap[preferences.flights.cabinClass] || "ECONOMY",
    nonStop: preferences.flights.directOnly,
    max: 10,
  };

  const [flightsResult, hotelsResult, activitiesResult] = await Promise.allSettled([
    searchFlights(flightParams),
    searchHotelOffers({
      cityCode: destData.iataCode,
      checkInDate: departureDate,
      checkOutDate: returnDate,
      adults: preferences.travelers.adults,
      ratings: preferences.accommodation.starRating
        ? String(preferences.accommodation.starRating)
        : "3,4,5",
    }),
    searchActivities(destData.latitude, destData.longitude, 20),
  ]);

  return {
    destination: {
      city: destData.cityName,
      country: destData.countryName,
      iataCode: destData.iataCode,
      lat: destData.latitude,
      lng: destData.longitude,
    },
    dates: { departureDate, returnDate },
    flights: flightsResult.status === "fulfilled" ? flightsResult.value : [],
    hotels: hotelsResult.status === "fulfilled" ? hotelsResult.value : [],
    activities: activitiesResult.status === "fulfilled" ? activitiesResult.value : [],
  };
}

function resolveDates(preferences: TravelPreferences): {
  departureDate: string;
  returnDate: string;
} {
  const today = new Date();

  if (preferences.dates.departureDate && preferences.dates.returnDate) {
    return {
      departureDate: preferences.dates.departureDate,
      returnDate: preferences.dates.returnDate,
    };
  }

  // Default: 3 weeks from now, 7-day trip
  const departure = new Date(today);
  departure.setDate(departure.getDate() + 21);

  let durationDays = 7;
  if (preferences.dates.duration) {
    const match = preferences.dates.duration.match(/(\d+)/);
    if (match) {
      const num = parseInt(match[1]);
      if (preferences.dates.duration.includes("week")) {
        durationDays = num * 7;
      } else {
        durationDays = num;
      }
    }
  }

  const returnDate = new Date(departure);
  returnDate.setDate(returnDate.getDate() + durationDays);

  if (preferences.dates.departureDate) {
    const dep = new Date(preferences.dates.departureDate);
    const ret = new Date(dep);
    ret.setDate(ret.getDate() + durationDays);
    return {
      departureDate: preferences.dates.departureDate,
      returnDate: ret.toISOString().split("T")[0],
    };
  }

  return {
    departureDate: departure.toISOString().split("T")[0],
    returnDate: returnDate.toISOString().split("T")[0],
  };
}
