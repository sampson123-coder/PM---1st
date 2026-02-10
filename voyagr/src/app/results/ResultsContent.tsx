"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useGenerateTrips } from "@/hooks/useGenerateTrips";
import TripCardGrid from "@/components/trips/TripCardGrid";
import SearchLoadingState from "@/components/search/SearchLoadingState";

export default function ResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { trips, loading, error, refresh } = useGenerateTrips(query);

  if (loading) {
    return <SearchLoadingState query={query} />;
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">:(</div>
          <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
          <p className="text-muted mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="gradient-btn text-white px-6 py-3 rounded-xl font-medium cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-muted text-lg">No trips found. Try a different search.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Search summary */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-muted text-sm mb-2">Results for</p>
          <h1 className="text-2xl md:text-3xl font-bold">&ldquo;{query}&rdquo;</h1>
        </motion.div>

        {/* Trip cards */}
        <TripCardGrid trips={trips} onRefresh={refresh} />
      </div>
    </div>
  );
}
