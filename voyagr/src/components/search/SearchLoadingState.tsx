"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  { text: "Understanding your request...", icon: "brain" },
  { text: "Searching for flights...", icon: "plane" },
  { text: "Finding the best hotels...", icon: "hotel" },
  { text: "Discovering activities...", icon: "activities" },
  { text: "Packaging your trips...", icon: "package" },
];

interface SearchLoadingStateProps {
  query: string;
}

export default function SearchLoadingState({
  query,
}: SearchLoadingStateProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) =>
        prev < loadingSteps.length - 1 ? prev + 1 : prev
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* Animated globe/plane */}
        <motion.div
          className="mb-8 relative inline-block"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-20 h-20 rounded-full border-2 border-accent/30 flex items-center justify-center">
            <motion.svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-accent"
              animate={{ x: [-2, 2, -2], y: [-1, 1, -1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
            </motion.svg>
          </div>
        </motion.div>

        {/* Query display */}
        <p className="text-muted text-sm mb-6 truncate max-w-md mx-auto">
          &ldquo;{query}&rdquo;
        </p>

        {/* Loading steps */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-lg font-medium"
            >
              {loadingSteps[currentStep].text}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-6">
          {loadingSteps.map((_, index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full"
              animate={{
                backgroundColor:
                  index <= currentStep
                    ? "rgb(102, 126, 234)"
                    : "rgba(255, 255, 255, 0.1)",
                scale: index === currentStep ? 1.3 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
