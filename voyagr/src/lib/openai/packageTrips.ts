import { getOpenAIClient } from "./client";
import { getPackageTripsPrompt } from "./prompts";
import { TripOption } from "@/types/travel";
import { AmadeusFlightOffer, AmadeusHotelOffer, AmadeusActivity } from "@/lib/amadeus/types";
import { CarRentalLink } from "@/lib/carRental";

interface PackageInput {
  flights: AmadeusFlightOffer[];
  hotels: AmadeusHotelOffer[];
  activities: AmadeusActivity[];
  carRental: CarRentalLink | null;
  destination: {
    city: string;
    country: string;
    lat: number;
    lng: number;
    iataCode: string;
  };
  origin: {
    city: string;
    iataCode: string;
  };
  dates: {
    departureDate: string;
    returnDate: string;
  };
  activityCount: number;
  variation: number;
  flightBookingUrl: string;
  hotelBookingUrl: string;
}

export async function packageTrips(input: PackageInput): Promise<TripOption[]> {
  const openai = getOpenAIClient();

  // Build a concise data summary for GPT
  const dataSummary = buildDataSummary(input);

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    response_format: { type: "json_object" },
    temperature: 0.8,
    max_tokens: 4000,
    messages: [
      {
        role: "system",
        content: getPackageTripsPrompt(
          input.activityCount,
          input.variation,
          input.carRental !== null
        ),
      },
      {
        role: "user",
        content: dataSummary,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No response from OpenAI when packaging trips");
  }

  const parsed = JSON.parse(content) as { trips: TripOption[] };

  if (!parsed.trips || !Array.isArray(parsed.trips)) {
    throw new Error("Invalid trip package format from OpenAI");
  }

  return parsed.trips;
}

function buildDataSummary(input: PackageInput): string {
  const { flights, hotels, activities, carRental, destination, origin, dates } = input;

  const flightsSummary = flights.slice(0, 10).map((f, i) => {
    const outbound = f.itineraries[0];
    const returnFlight = f.itineraries[1];
    const firstSeg = outbound?.segments[0];
    const lastSeg = outbound?.segments[outbound.segments.length - 1];
    const returnFirstSeg = returnFlight?.segments[0];
    const returnLastSeg = returnFlight?.segments[returnFlight.segments.length - 1];

    return {
      index: i + 1,
      airline: f.validatingAirlineCodes[0] || firstSeg?.carrierCode || "Unknown",
      price: `${f.price.currency} ${f.price.grandTotal}`,
      outbound: outbound
        ? {
            departure: `${firstSeg?.departure.iataCode} at ${firstSeg?.departure.at}`,
            arrival: `${lastSeg?.arrival.iataCode} at ${lastSeg?.arrival.at}`,
            duration: outbound.duration,
            stops: outbound.segments.length - 1,
            flightNumber: `${firstSeg?.carrierCode}${firstSeg?.number}`,
          }
        : null,
      return: returnFlight
        ? {
            departure: `${returnFirstSeg?.departure.iataCode} at ${returnFirstSeg?.departure.at}`,
            arrival: `${returnLastSeg?.arrival.iataCode} at ${returnLastSeg?.arrival.at}`,
            duration: returnFlight.duration,
            stops: returnFlight.segments.length - 1,
            flightNumber: `${returnFirstSeg?.carrierCode}${returnFirstSeg?.number}`,
          }
        : null,
    };
  });

  const hotelsSummary = hotels.slice(0, 10).map((h, i) => ({
    index: i + 1,
    name: h.hotel.name,
    hotelId: h.hotel.hotelId,
    cityCode: h.hotel.cityCode,
    available: h.available,
    offers: h.offers?.slice(0, 2).map((o) => ({
      price: `${o.price.currency} ${o.price.total}`,
      roomType: o.room.type,
      checkIn: o.checkInDate,
      checkOut: o.checkOutDate,
    })),
  }));

  const activitiesSummary = activities.slice(0, 20).map((a, i) => ({
    index: i + 1,
    name: a.name,
    description: a.shortDescription?.substring(0, 150),
    price: `${a.price.currencyCode} ${a.price.amount}`,
    rating: a.rating,
    bookingUrl: a.bookingLink,
  }));

  let summary = `## Travel Data for ${destination.city}, ${destination.country}

### Trip Details
- Origin: ${origin.city} (${origin.iataCode})
- Destination: ${destination.city} (${destination.iataCode}), ${destination.country}
- Dates: ${dates.departureDate} to ${dates.returnDate}
- Coordinates: ${destination.lat}, ${destination.lng}

### Fallback Booking URLs
- Flight search: ${input.flightBookingUrl}
- Hotel search: ${input.hotelBookingUrl}

### Available Flights (${flightsSummary.length} options)
${JSON.stringify(flightsSummary, null, 2)}

### Available Hotels (${hotelsSummary.length} options)
${JSON.stringify(hotelsSummary, null, 2)}

### Available Activities (${activitiesSummary.length} options)
${JSON.stringify(activitiesSummary, null, 2)}`;

  if (carRental) {
    summary += `

### Car Rental
${JSON.stringify(carRental, null, 2)}`;
  }

  return summary;
}
