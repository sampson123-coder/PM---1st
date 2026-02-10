"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TripOption } from "@/types/travel";
import TripCard from "./TripCard";
import RefreshButton from "./RefreshButton";

interface TripCardGridProps {
  trips: TripOption[];
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export default function TripCardGrid({ trips, onRefresh, isRefreshing }: TripCardGridProps) {
  const [key, setKey] = useState(0);

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
    onRefresh();
  };

  return (
    <div>
      {/* Refresh button */}
      <div className="flex justify-center mb-8">
        <RefreshButton onClick={handleRefresh} isLoading={isRefreshing} />
      </div>

      {/* Trip cards grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
            exit: {
              opacity: 0,
              y: -20,
              transition: { duration: 0.3 },
            },
          }}
        >
          {trips.map((trip, index) => (
            <TripCard key={trip.id} trip={trip} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
