import { getAmadeusClient } from "./client";
import { AmadeusHotel, AmadeusHotelOffer } from "./types";

export interface HotelSearchParams {
  cityCode: string;
  checkInDate: string;
  checkOutDate: string;
  adults?: number;
  ratings?: string;
  radius?: number;
}

export async function searchHotelsByCity(
  cityCode: string,
  ratings: string = "3,4,5"
): Promise<AmadeusHotel[]> {
  const amadeus = getAmadeusClient();

  const response = await amadeus.referenceData.locations.hotels.byCity.get({
    cityCode,
    ratings,
    radius: 30,
    radiusUnit: "KM",
    hotelSource: "ALL",
  });

  return (response.data as AmadeusHotel[]).slice(0, 10);
}

export async function searchHotelOffers(
  params: HotelSearchParams
): Promise<AmadeusHotelOffer[]> {
  const amadeus = getAmadeusClient();

  // Step 1: Get hotel IDs for the city
  const hotels = await searchHotelsByCity(
    params.cityCode,
    params.ratings || "3,4,5"
  );

  if (hotels.length === 0) return [];

  const hotelIds = hotels.map((h) => h.hotelId).slice(0, 5);

  // Step 2: Get offers for those hotels
  const response = await amadeus.shopping.hotelOffersSearch.get({
    hotelIds: hotelIds.join(","),
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
    adults: params.adults || 2,
    currency: "USD",
  });

  return response.data as AmadeusHotelOffer[];
}
