import { TripOption } from "@/types/travel";
import { formatPrice } from "@/lib/utils";

interface HotelSectionProps {
  hotel: TripOption["hotel"];
}

export default function HotelSection({ hotel }: HotelSectionProps) {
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
          <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01" />
          <path d="M16 6h.01" />
          <path d="M12 6h.01" />
          <path d="M12 10h.01" />
          <path d="M12 14h.01" />
          <path d="M16 10h.01" />
          <path d="M16 14h.01" />
          <path d="M8 10h.01" />
          <path d="M8 14h.01" />
        </svg>
        Hotel
      </h4>
      <div className="text-sm">
        <div className="flex items-center justify-between">
          <span className="font-medium">{hotel.name}</span>
          <span className="text-yellow-400 text-xs">
            {"★".repeat(hotel.stars)}
            {"☆".repeat(5 - hotel.stars)}
          </span>
        </div>
        <p className="text-muted text-xs mt-1">{hotel.address}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-muted text-xs">
            {formatPrice(hotel.pricePerNight)} / night
          </span>
          <span className="font-medium text-accent">
            {formatPrice(hotel.totalPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}
