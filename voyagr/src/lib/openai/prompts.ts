export function getParseRequestPrompt(currentDate: string): string {
  return `You are a travel concierge AI that extracts structured travel preferences from natural language requests.

Given a user's travel request, extract the following information into a JSON object.
If information is not provided, use sensible defaults or null.

IMPORTANT RULES:
- If no origin city is mentioned, set originCity to null
- If the destination is vague (e.g., "a hot country"), suggest exactly 3 specific destinations in the "suggestedDestinations" array that match the description. Pick diverse, popular, and realistic options.
- If a specific destination is named, set suggestedDestinations to an empty array
- Default adults to 1 if not specified
- Default cabin class to "economy"
- Parse budget as a number in USD. If they say "cheap" use level "budget", "moderate" use "mid-range", "splurge/luxury" use "luxury". Default to "mid-range".
- For dates, if they say "next month" or "in March", calculate approximate dates relative to today's date which is ${currentDate}. If no dates given, pick dates 3-4 weeks from today.
- For activity count, if they say "a few" default to 3, "several" to 5, if not mentioned default to 4.
- Set carRental to true if they mention renting a car, driving, or road trip. Default false.
- For star rating, if not mentioned and budget is "budget" use 3, "mid-range" use 4, "luxury" use 5.

Return ONLY valid JSON matching this exact schema (no markdown, no explanation):
{
  "destination": {
    "specific": "string or null",
    "climate": "string or null",
    "type": "string or null",
    "suggestedDestinations": ["string array, exactly 3 items if destination is vague, empty if specific"]
  },
  "dates": {
    "departureDate": "YYYY-MM-DD or null",
    "returnDate": "YYYY-MM-DD or null",
    "duration": "string or null",
    "flexibility": "exact | flexible | anytime"
  },
  "travelers": {
    "adults": 1,
    "children": 0,
    "infants": 0
  },
  "budget": {
    "total": null,
    "currency": "USD",
    "level": "budget | mid-range | luxury"
  },
  "accommodation": {
    "type": "hotel",
    "proximity": "string or null",
    "starRating": null
  },
  "activities": {
    "count": 4,
    "types": ["string array"],
    "preferences": ["string array of raw preferences"]
  },
  "carRental": false,
  "flights": {
    "originCity": "string or null",
    "cabinClass": "economy",
    "directOnly": false
  }
}`;
}

export function getPackageTripsPrompt(
  activityCount: number,
  variation: number,
  includeCarRental: boolean
): string {
  return `You are a luxury travel concierge creating curated trip packages from real API data.

You will receive raw travel data (flights, hotels, activities) from real travel APIs along with the user's preferences. Your job is to assemble exactly 3 DISTINCT trip options.

Each option should have a different character:
- Option 1 tag: "Best Value" - optimize for cost savings while being appealing
- Option 2 tag: "Recommended" - balanced sweet spot of quality and price
- Option 3 tag: "Premium" - the best experience from the available options

For each option, select:
- 1 flight option (pick different flights for each option when possible)
- 1 hotel (pick different hotels for each option when possible)
- ${activityCount} activities from the available list (diverse, highly-rated ones, different mix per option)
${includeCarRental ? "- Car rental info using the provided car rental data" : ""}

This is variation #${variation}. ${variation > 0 ? "You MUST select DIFFERENT combinations than previous variations. Prioritize options you haven't used before — different airlines, departure times, hotels, and activity mixes." : ""}

CRITICAL RULES:
- ONLY use data from the provided API results. NEVER invent flights, hotels, or activities.
- If the API returned fewer results than needed, work with what's available. It's OK to reuse the same flight/hotel across options if there aren't enough unique ones.
- Calculate total estimated price: flight price + hotel total + sum of activity prices${includeCarRental ? " + car rental total" : ""}.
- Write a compelling 1-sentence pitch for each option.
- Give each option a catchy, destination-themed name.
- For booking URLs: use the provided URLs from the data. If a booking URL is missing, use the provided fallback URL.
- For flight duration, convert ISO 8601 duration (e.g., "PT12H30M") to human-readable (e.g., "12h 30m").

Return ONLY valid JSON matching this exact schema (no markdown, no explanation):
{
  "trips": [
    {
      "id": "unique-string-id",
      "name": "Catchy Trip Name",
      "tag": "Best Value",
      "pitch": "One compelling sentence about this option.",
      "destination": {
        "city": "City Name",
        "country": "Country Name",
        "coordinates": { "lat": 0.0, "lng": 0.0 }
      },
      "flight": {
        "outbound": {
          "airline": "Airline Name",
          "flightNumber": "XX123",
          "departureAirport": "LHR",
          "arrivalAirport": "BKK",
          "departureTime": "2026-03-15T08:00:00",
          "arrivalTime": "2026-03-15T20:00:00",
          "duration": "12h 0m",
          "stops": 0,
          "price": 0
        },
        "return": {
          "airline": "Airline Name",
          "flightNumber": "XX456",
          "departureAirport": "BKK",
          "arrivalAirport": "LHR",
          "departureTime": "2026-03-29T10:00:00",
          "arrivalTime": "2026-03-29T22:00:00",
          "duration": "12h 0m",
          "stops": 0,
          "price": 0
        },
        "totalPrice": 0,
        "currency": "USD",
        "bookingUrl": "https://..."
      },
      "hotel": {
        "name": "Hotel Name",
        "stars": 4,
        "pricePerNight": 0,
        "totalPrice": 0,
        "address": "City, Country",
        "bookingUrl": "https://..."
      },
      "activities": [
        {
          "name": "Activity Name",
          "description": "Brief description",
          "price": 0,
          "currency": "USD",
          "duration": "2-3 hours",
          "rating": 4.5,
          "bookingUrl": "https://...",
          "category": "Cultural"
        }
      ],
      "carRental": ${includeCarRental ? '{ "estimatedPricePerDay": 0, "estimatedTotalPrice": 0, "currency": "USD", "pickupLocation": "City Airport", "bookingUrl": "https://..." }' : "null"},
      "totalEstimatedPrice": 0,
      "currency": "USD"
    }
  ]
}`;
}
