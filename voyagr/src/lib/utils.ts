export function formatPrice(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(dateTimeString: string): string {
  return new Date(dateTimeString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function buildGoogleFlightsUrl(
  origin: string,
  destination: string,
  departureDate: string,
  returnDate?: string
): string {
  const params = new URLSearchParams({
    q: `flights from ${origin} to ${destination}`,
    date: departureDate,
  });
  if (returnDate) params.set("return_date", returnDate);
  return `https://www.google.com/travel/flights?${params.toString()}`;
}

export function buildBookingComUrl(
  city: string,
  checkIn: string,
  checkOut: string,
  adults: number = 2
): string {
  const params = new URLSearchParams({
    ss: city,
    checkin: checkIn,
    checkout: checkOut,
    group_adults: adults.toString(),
    no_rooms: "1",
  });
  return `https://www.booking.com/searchresults.html?${params.toString()}`;
}

export function buildKayakCarRentalUrl(
  pickupLocation: string,
  pickupDate: string,
  dropoffDate: string
): string {
  const params = new URLSearchParams({
    pickup: pickupLocation,
    dropoff: pickupLocation,
    pickupDate,
    dropoffDate,
  });
  return `https://www.kayak.com/cars?${params.toString()}`;
}
