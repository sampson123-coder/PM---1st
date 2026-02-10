"use client";

import { motion } from "framer-motion";
import SearchBar from "@/components/search/SearchBar";

const exampleQueries = [
  "Beach holiday in Bali with surfing and temples",
  "City break in Tokyo, 5 days, street food tours",
  "Hot country with 4 activities, near airport, car rental",
  "Family trip to Spain, 2 weeks, budget-friendly",
];

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-6">
      <div className="max-w-3xl w-full text-center">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Where do you want to{" "}
            <span className="gradient-text">explore?</span>
          </h1>
          <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto">
            Describe your dream holiday and we&apos;ll create 3 complete trip
            options with flights, hotels, activities, and booking links.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <SearchBar />
        </motion.div>

        {/* Example Queries */}
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <span className="text-sm text-muted mr-2 self-center">Try:</span>
          {exampleQueries.map((query) => (
            <button
              key={query}
              className="text-sm px-4 py-2 rounded-full glass glass-hover text-muted hover:text-foreground transition-colors cursor-pointer"
              onClick={() => {
                const event = new CustomEvent("setSearchQuery", {
                  detail: query,
                });
                window.dispatchEvent(event);
              }}
            >
              {query}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
