"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import VoiceInput from "./VoiceInput";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = useCallback(async () => {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    const params = new URLSearchParams({ q: trimmed });
    router.push(`/results?${params.toString()}`);
  }, [query, isLoading, router]);

  // Listen for example query clicks
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setQuery(customEvent.detail);
    };
    window.addEventListener("setSearchQuery", handler);
    return () => window.removeEventListener("setSearchQuery", handler);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        className="glass p-2 flex items-center gap-2"
        whileFocus={{ boxShadow: "0 0 40px rgba(102, 126, 234, 0.2)" }}
      >
        {/* Search icon */}
        <div className="pl-3 text-muted">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        {/* Text input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your dream holiday..."
          className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted/60 text-base py-3 px-2"
          disabled={isLoading}
        />

        {/* Voice input button */}
        <VoiceInput onTranscript={(text) => setQuery(text)} />

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={!query.trim() || isLoading}
          className="gradient-btn text-white px-6 py-3 rounded-xl font-medium text-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
        >
          {isLoading ? (
            <motion.div
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          ) : (
            "Search"
          )}
        </button>
      </motion.div>
    </div>
  );
}
