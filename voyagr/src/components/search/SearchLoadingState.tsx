"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  { text: "Understanding your request...", icon: "brain" },
  { text: "Searching for flights...", icon: "plane" },
  { text: "Finding the best hotels...", icon: "hotel" },
  { text: "Discovering activities...", icon: "activities" },
  { text: "Packaging your perfect trips...", icon: "package" },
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
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6">
      <motion.div
        className="text-center max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated globe with orbiting plane */}
        <div className="mb-8 relative inline-block">
          <motion.div
            className="w-24 h-24 rounded-full border-2 border-accent/20 flex items-center justify-center mx-auto"
            animate={{
              boxShadow: [
                "0 0 20px rgba(102, 126, 234, 0.1)",
                "0 0 40px rgba(102, 126, 234, 0.25)",
                "0 0 20px rgba(102, 126, 234, 0.1)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {/* Globe */}
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-accent"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20" />
            </svg>
          </motion.div>

          {/* Orbiting plane */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-accent"
              >
                <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Query display */}
        <p className="text-muted text-sm mb-8 truncate max-w-md mx-auto">
          &ldquo;{query}&rdquo;
        </p>

        {/* Loading steps */}
        <div className="h-8 mb-6">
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

        {/* Progress bar */}
        <div className="w-64 mx-auto h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #667eea, #764ba2)",
            }}
            initial={{ width: "0%" }}
            animate={{
              width: `${((currentStep + 1) / loadingSteps.length) * 100}%`,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-4">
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
      </motion.div>
    </div>
  );
}
