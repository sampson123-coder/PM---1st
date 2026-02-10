import { getAmadeusClient } from "./client";
import { AmadeusActivity } from "./types";

export async function searchActivities(
  latitude: number,
  longitude: number,
  radius: number = 20
): Promise<AmadeusActivity[]> {
  const amadeus = getAmadeusClient();

  const response = await amadeus.shopping.activities.get({
    latitude,
    longitude,
    radius,
  });

  return response.data as AmadeusActivity[];
}
