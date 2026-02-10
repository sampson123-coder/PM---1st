import { TripOption } from "@/types/travel";
import { formatPrice } from "@/lib/utils";

interface FlightSectionProps {
  flight: TripOption["flight"];
}

export default function FlightSection({ flight }: FlightSectionProps) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 flex items-center gap-2">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
        Flights
      </h4>
      <div className="space-y-2">
        {/* Outbound */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="font-medium">{flight.outbound.departureAirport}</span>
            <span className="text-muted mx-2">→</span>
            <span className="font-medium">{flight.outbound.arrivalAirport}</span>
          </div>
          <span className="text-muted text-xs">{flight.outbound.airline} · {flight.outbound.duration}</span>
        </div>
        {/* Return */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="font-medium">{flight.return.departureAirport}</span>
            <span className="text-muted mx-2">→</span>
            <span className="font-medium">{flight.return.arrivalAirport}</span>
          </div>
          <span className="text-muted text-xs">{flight.return.airline} · {flight.return.duration}</span>
        </div>
        <div className="text-right text-sm font-medium text-accent">
          {formatPrice(flight.totalPrice, flight.currency)}
        </div>
      </div>
    </div>
  );
}
