import { getAmadeusClient } from "./client";
import { AmadeusLocation } from "./types";

export async function resolveLocation(
  keyword: string
): Promise<AmadeusLocation[]> {
  const amadeus = getAmadeusClient();

  const response = await amadeus.referenceData.locations.get({
    keyword,
    subType: "CITY,AIRPORT",
    "page[limit]": 5,
  });

  return response.data as AmadeusLocation[];
}

export async function getIATACode(cityOrCountry: string): Promise<{
  iataCode: string;
  cityName: string;
  countryName: string;
  latitude: number;
  longitude: number;
} | null> {
  const locations = await resolveLocation(cityOrCountry);

  if (locations.length === 0) return null;

  // Prefer city over airport
  const city = locations.find((l) => l.subType === "CITY") || locations[0];

  return {
    iataCode: city.iataCode,
    cityName: city.address.cityName,
    countryName: city.address.countryName,
    latitude: city.geoCode.latitude,
    longitude: city.geoCode.longitude,
  };
}
