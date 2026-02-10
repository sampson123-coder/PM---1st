import { getAmadeusClient } from "./client";
import { AmadeusFlightOffer } from "./types";

export interface FlightSearchParams {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  travelClass?: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";
  nonStop?: boolean;
  max?: number;
}

export async function searchFlights(
  params: FlightSearchParams
): Promise<AmadeusFlightOffer[]> {
  const amadeus = getAmadeusClient();

  const searchParams: Record<string, string | number | boolean> = {
    originLocationCode: params.originLocationCode,
    destinationLocationCode: params.destinationLocationCode,
    departureDate: params.departureDate,
    adults: params.adults,
    max: params.max || 10,
  };

  if (params.returnDate) {
    searchParams.returnDate = params.returnDate;
  }
  if (params.travelClass) {
    searchParams.travelClass = params.travelClass;
  }
  if (params.nonStop) {
    searchParams.nonStop = params.nonStop;
  }

  const response = await amadeus.shopping.flightOffersSearch.get(searchParams);

  return response.data as AmadeusFlightOffer[];
}
