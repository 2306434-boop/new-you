"use client";

import { Suspense, lazy } from "react";
import { motion } from "framer-motion";

const Scene3D = lazy(() => import("./Scene3D"));

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-[#050a14]" />}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-10 bg-radial-gradient pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 0%, #050a14 75%)" }}
      />

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs text-cyan-300 mb-6 tracking-widest uppercase">
            Your Mental Wellness Journey
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6"
        >
          Discover{" "}
          <span className="gradient-text">A New You</span>
          <br />
          From the Inside
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Breathe, reflect, and grow with guided meditations, mood tracking,
          and immersive 3D experiences designed to nurture your mental health.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#breathe"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-violet-500/25"
          >
            Begin Breathing Exercise
          </a>
          <a
            href="#features"
            className="px-8 py-4 rounded-full glass text-white/80 font-semibold text-lg hover:bg-white/10 transition-all"
          >
            Explore Features
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2 text-white/30 text-xs">
            <span>Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
