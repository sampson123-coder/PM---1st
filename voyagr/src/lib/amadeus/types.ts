export interface AmadeusLocation {
  type: string;
  subType: string;
  name: string;
  iataCode: string;
  address: {
    cityName: string;
    countryName: string;
    countryCode: string;
  };
  geoCode: {
    latitude: number;
    longitude: number;
  };
}

export interface AmadeusFlightOffer {
  type: string;
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  numberOfBookableSeats: number;
  itineraries: AmadeusItinerary[];
  price: {
    currency: string;
    total: string;
    base: string;
    grandTotal: string;
  };
  validatingAirlineCodes: string[];
  travelerPricings: unknown[];
}

export interface AmadeusItinerary {
  duration: string;
  segments: AmadeusSegment[];
}

export interface AmadeusSegment {
  departure: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  arrival: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  carrierCode: string;
  number: string;
  aircraft: { code: string };
  operating?: { carrierCode: string };
  duration: string;
  numberOfStops: number;
}

export interface AmadeusHotel {
  chainCode?: string;
  iataCode: string;
  dupeId: number;
  name: string;
  hotelId: string;
  geoCode: {
    latitude: number;
    longitude: number;
  };
  address: {
    countryCode: string;
  };
}

export interface AmadeusHotelOffer {
  type: string;
  hotel: {
    hotelId: string;
    name: string;
    cityCode: string;
    latitude: number;
    longitude: number;
  };
  available: boolean;
  offers: {
    id: string;
    checkInDate: string;
    checkOutDate: string;
    room: {
      type: string;
      description?: { text: string };
    };
    price: {
      currency: string;
      total: string;
    };
  }[];
}

export interface AmadeusActivity {
  id: string;
  type: string;
  name: string;
  shortDescription: string;
  description?: string;
  geoCode: {
    latitude: number;
    longitude: number;
  };
  rating: string;
  price: {
    currencyCode: string;
    amount: string;
  };
  bookingLink: string;
  pictures?: string[];
}

export interface AmadeusResponse<T> {
  data: T[];
  meta?: {
    count: number;
    links?: Record<string, string>;
  };
}
