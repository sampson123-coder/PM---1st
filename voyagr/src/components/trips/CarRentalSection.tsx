import { CarRental } from "@/types/travel";
import { formatPrice } from "@/lib/utils";

interface CarRentalSectionProps {
  carRental: CarRental;
}

export default function CarRentalSection({ carRental }: CarRentalSectionProps) {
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
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.4A2 2 0 0 0 13.7 6H10l-4 4-4 2v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
        Car Rental
      </h4>
      <div className="text-sm">
        <div className="flex items-center justify-between">
          <span className="font-medium">{carRental.pickupLocation}</span>
          <span className="text-muted text-xs">
            ~{formatPrice(carRental.estimatedPricePerDay, carRental.currency)} / day
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <a
            href={carRental.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-accent hover:underline"
          >
            Search on Kayak →
          </a>
          <span className="font-medium text-accent">
            ~{formatPrice(carRental.estimatedTotalPrice, carRental.currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
