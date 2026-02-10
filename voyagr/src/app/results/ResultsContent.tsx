"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useGenerateTrips } from "@/hooks/useGenerateTrips";
import TripCardGrid from "@/components/trips/TripCardGrid";
import SearchLoadingState from "@/components/search/SearchLoadingState";

export default function ResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { trips, loading, refreshing, error, refresh } = useGenerateTrips(query);

  if (loading) {
    return <SearchLoadingState query={query} />;
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-error">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
          <p className="text-muted mb-6">{error}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="gradient-btn text-white px-6 py-3 rounded-xl font-medium cursor-pointer"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="glass glass-hover px-6 py-3 rounded-xl font-medium text-muted hover:text-foreground transition-colors"
            >
              New Search
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (trips.length === 0 && !refreshing) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">No trips found</h2>
          <p className="text-muted mb-6">
            We couldn&apos;t find trips matching your request. Try being more specific or choosing a different destination.
          </p>
          <Link
            href="/"
            className="gradient-btn text-white px-6 py-3 rounded-xl font-medium inline-block"
          >
            Try a Different Search
          </Link>
        </motion.div>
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
          <h1 className="text-2xl md:text-3xl font-bold mb-3">&ldquo;{query}&rdquo;</h1>
          <Link
            href="/"
            className="text-sm text-accent hover:underline transition-colors"
          >
            Start a new search
          </Link>
        </motion.div>

        {/* Trip cards */}
        <AnimatePresence mode="wait">
          <TripCardGrid trips={trips} onRefresh={refresh} isRefreshing={refreshing} />
        </AnimatePresence>
      </div>
    </div>
  );
}
