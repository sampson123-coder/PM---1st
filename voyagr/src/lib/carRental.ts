import { buildKayakCarRentalUrl } from "./utils";

export interface CarRentalLink {
  provider: string;
  estimatedPricePerDay: number;
  estimatedTotalPrice: number;
  currency: string;
  pickupLocation: string;
  bookingUrl: string;
}

export function generateCarRentalLink(
  city: string,
  pickupDate: string,
  dropoffDate: string,
  budgetLevel: "budget" | "mid-range" | "luxury" = "mid-range"
): CarRentalLink {
  // Estimated daily rates by budget level (rough averages)
  const dailyRates: Record<string, number> = {
    budget: 25,
    "mid-range": 45,
    luxury: 85,
  };

  const pricePerDay = dailyRates[budgetLevel];
  const days = Math.max(
    1,
    Math.ceil(
      (new Date(dropoffDate).getTime() - new Date(pickupDate).getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  return {
    provider: "Kayak",
    estimatedPricePerDay: pricePerDay,
    estimatedTotalPrice: pricePerDay * days,
    currency: "USD",
    pickupLocation: `${city} Airport`,
    bookingUrl: buildKayakCarRentalUrl(city, pickupDate, dropoffDate),
  };
}
