"use client";

import { motion } from "framer-motion";

export default function GradientBackground() {
  return (
    <div className="mesh-gradient">
      {/* Animated floating orbs for depth */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(102,126,234,0.3) 0%, transparent 70%)",
          top: "10%",
          left: "15%",
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(118,75,162,0.3) 0%, transparent 70%)",
          top: "60%",
          right: "10%",
        }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 20, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(240,147,251,0.3) 0%, transparent 70%)",
          bottom: "20%",
          left: "50%",
        }}
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -30, 10, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
