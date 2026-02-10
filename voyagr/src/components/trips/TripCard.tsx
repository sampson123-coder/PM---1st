"use client";

import { motion } from "framer-motion";
import { TripOption } from "@/types/travel";
import { formatPrice } from "@/lib/utils";
import FlightSection from "./FlightSection";
import HotelSection from "./HotelSection";
import ActivitiesSection from "./ActivitiesSection";
import CarRentalSection from "./CarRentalSection";

interface TripCardProps {
  trip: TripOption;
  index: number;
}

const tagColors: Record<string, string> = {
  "Best Value": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  Recommended: "bg-accent/20 text-blue-300 border-accent/30",
  Premium: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

export default function TripCard({ trip, index }: TripCardProps) {
  return (
    <motion.div
      className="glass p-6 flex flex-col h-full"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        scale: 1.01,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-xs px-3 py-1 rounded-full border font-medium ${
              tagColors[trip.tag] || tagColors["Recommended"]
            }`}
          >
            {trip.tag}
          </span>
          <span className="text-2xl font-bold gradient-text">
            {formatPrice(trip.totalEstimatedPrice, trip.currency)}
          </span>
        </div>
        <h3 className="text-xl font-bold">{trip.name}</h3>
        <p className="text-sm text-muted mt-1">
          {trip.destination.city}, {trip.destination.country}
        </p>
        <p className="text-sm text-muted/70 mt-2 italic">{trip.pitch}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-white/5 my-3" />

      {/* Sections */}
      <div className="space-y-4 flex-1">
        <FlightSection flight={trip.flight} />
        <HotelSection hotel={trip.hotel} />
        <ActivitiesSection activities={trip.activities} />
        {trip.carRental && <CarRentalSection carRental={trip.carRental} />}
      </div>

      {/* Book All Button */}
      <div className="mt-6 pt-4 border-t border-white/5">
        <p className="text-xs text-muted mb-3 text-center">
          Total estimated: {formatPrice(trip.totalEstimatedPrice, trip.currency)}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={trip.flight.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-center py-2 px-3 rounded-lg glass glass-hover text-muted hover:text-foreground transition-colors"
          >
            Book Flight
          </a>
          <a
            href={trip.hotel.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-center py-2 px-3 rounded-lg glass glass-hover text-muted hover:text-foreground transition-colors"
          >
            Book Hotel
          </a>
        </div>
      </div>
    </motion.div>
  );
}
