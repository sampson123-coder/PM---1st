import { Activity } from "@/types/travel";
import { formatPrice } from "@/lib/utils";

interface ActivitiesSectionProps {
  activities: Activity[];
}

export default function ActivitiesSection({
  activities,
}: ActivitiesSectionProps) {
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        Activities ({activities.length})
      </h4>
      <div className="space-y-2">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <div className="flex-1 min-w-0">
              <a
                href={activity.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-accent transition-colors truncate block"
              >
                {activity.name}
              </a>
              {activity.rating > 0 && (
                <span className="text-xs text-yellow-400">
                  {"★".repeat(Math.round(activity.rating))} {activity.rating.toFixed(1)}
                </span>
              )}
            </div>
            <span className="text-muted text-xs ml-2 shrink-0">
              {formatPrice(activity.price, activity.currency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
