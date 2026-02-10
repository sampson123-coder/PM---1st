"use client";

import { motion } from "framer-motion";
import { TripOption } from "@/types/travel";
import TripCard from "./TripCard";
import RefreshButton from "./RefreshButton";

interface TripCardGridProps {
  trips: TripOption[];
  onRefresh: () => void;
}

export default function TripCardGrid({ trips, onRefresh }: TripCardGridProps) {
  return (
    <div>
      {/* Refresh button */}
      <div className="flex justify-center mb-8">
        <RefreshButton onClick={onRefresh} />
      </div>

      {/* Trip cards grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {trips.map((trip, index) => (
          <TripCard key={trip.id} trip={trip} index={index} />
        ))}
      </motion.div>
    </div>
  );
}
