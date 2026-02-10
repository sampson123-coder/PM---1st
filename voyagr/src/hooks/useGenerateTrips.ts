"use client";

import { useState, useEffect, useCallback } from "react";
import { TripOption } from "@/types/travel";

export function useGenerateTrips(query: string) {
  const [trips, setTrips] = useState<TripOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [variation, setVariation] = useState(0);

  const generate = useCallback(
    async (currentVariation: number, isRefresh: boolean = false) => {
      if (!query.trim()) return;

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const response = await fetch("/api/generate-trips", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, variation: currentVariation }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          throw new Error(
            errorData?.error || `Request failed with status ${response.status}`
          );
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || "Failed to generate trips");
        }

        setTrips(data.trips);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [query]
  );

  useEffect(() => {
    if (query.trim()) {
      generate(0);
    }
  }, [query, generate]);

  const refresh = useCallback(() => {
    const nextVariation = variation + 1;
    setVariation(nextVariation);
    generate(nextVariation, true);
  }, [variation, generate]);

  return { trips, loading, refreshing, error, refresh };
}
