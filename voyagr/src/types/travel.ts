export interface TravelPreferences {
  destination: {
    specific: string | null;
    climate: string | null;
    type: string | null;
    suggestedDestinations: string[];
  };
  dates: {
    departureDate: string | null;
    returnDate: string | null;
    duration: string | null;
    flexibility: "exact" | "flexible" | "anytime";
  };
  travelers: {
    adults: number;
    children: number;
    infants: number;
  };
  budget: {
    total: number | null;
    currency: string;
    level: "budget" | "mid-range" | "luxury";
  };
  accommodation: {
    type: string;
    proximity: string | null;
    starRating: number | null;
  };
  activities: {
    count: number;
    types: string[];
    preferences: string[];
  };
  carRental: boolean;
  flights: {
    originCity: string | null;
    cabinClass: "economy" | "business" | "first";
    directOnly: boolean;
  };
}

export interface FlightSegment {
  airline: string;
  flightNumber: string;
  departureAirport: string;
  arrivalAirport: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
}

export interface Activity {
  name: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  rating: number;
  bookingUrl: string;
  category: string;
}

export interface CarRental {
  estimatedPricePerDay: number;
  estimatedTotalPrice: number;
  currency: string;
  pickupLocation: string;
  bookingUrl: string;
}

export interface TripOption {
  id: string;
  name: string;
  tag: "Best Value" | "Recommended" | "Premium";
  pitch: string;
  destination: {
    city: string;
    country: string;
    coordinates: { lat: number; lng: number };
  };
  flight: {
    outbound: FlightSegment;
    return: FlightSegment;
    totalPrice: number;
    currency: string;
    bookingUrl: string;
  };
  hotel: {
    name: string;
    stars: number;
    pricePerNight: number;
    totalPrice: number;
    address: string;
    bookingUrl: string;
  };
  activities: Activity[];
  carRental: CarRental | null;
  totalEstimatedPrice: number;
  currency: string;
}
