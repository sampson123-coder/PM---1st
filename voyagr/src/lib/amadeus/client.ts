import Amadeus from "amadeus";

let amadeusClient: Amadeus | null = null;

export function getAmadeusClient(): Amadeus {
  if (!amadeusClient) {
    const clientId = process.env.AMADEUS_CLIENT_ID;
    const clientSecret = process.env.AMADEUS_CLIENT_SECRET;
    const hostname = process.env.AMADEUS_HOSTNAME || "test";

    if (!clientId || !clientSecret) {
      throw new Error(
        "Missing Amadeus API credentials. Set AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET in .env.local"
      );
    }

    amadeusClient = new Amadeus({
      clientId,
      clientSecret,
      hostname,
    });
  }

  return amadeusClient;
}
