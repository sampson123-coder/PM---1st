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
      exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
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

      {/* Book Buttons */}
      <div className="mt-6 pt-4 border-t border-white/5">
        <p className="text-xs text-muted mb-3 text-center">
          Total estimated: {formatPrice(trip.totalEstimatedPrice, trip.currency)}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={trip.flight.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-center py-2.5 px-3 rounded-lg glass glass-hover text-muted hover:text-foreground transition-colors flex items-center justify-center gap-1.5"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
            </svg>
            Book Flight
          </a>
          <a
            href={trip.hotel.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-center py-2.5 px-3 rounded-lg glass glass-hover text-muted hover:text-foreground transition-colors flex items-center justify-center gap-1.5"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
              <path d="M9 22v-4h6v4" />
            </svg>
            Book Hotel
          </a>
        </div>
      </div>
    </motion.div>
  );
}
