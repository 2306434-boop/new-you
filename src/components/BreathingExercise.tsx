"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PATTERNS = {
  "Box Breathing": [4, 4, 4, 4],
  "4-7-8": [4, 7, 8, 0],
  "Calm (2-1-4)": [2, 1, 4, 0],
} as const;

type PatternName = keyof typeof PATTERNS;

const PHASES = ["Inhale", "Hold", "Exhale", "Hold"] as const;

const PHASE_COLORS = ["#6ee7f7", "#a78bfa", "#f472b6", "#a78bfa"];

export default function BreathingExercise() {
  const [pattern, setPattern] = useState<PatternName>("Box Breathing");
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [countdown, setCountdown] = useState<number>(PATTERNS["Box Breathing"][0]);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const phaseRef = useRef(0);
  const countRef = useRef<number>(PATTERNS["Box Breathing"][0]);

  const durations = PATTERNS[pattern];

  const nextPhase = useCallback(() => {
    let next = (phaseRef.current + 1) % 4;
    // skip zero-duration phases
    while (durations[next] === 0) {
      if (next === 3) setCycles((c) => c + 1);
      next = (next + 1) % 4;
    }
    if (next === 0) setCycles((c) => c + 1);
    phaseRef.current = next;
    countRef.current = durations[next];
    setPhase(next);
    setCountdown(durations[next]);
  }, [durations]);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      countRef.current -= 1;
      setCountdown(countRef.current);
      if (countRef.current <= 0) nextPhase();
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, nextPhase]);

  const toggle = () => {
    if (!running) {
      phaseRef.current = 0;
      countRef.current = durations[0];
      setPhase(0);
      setCountdown(durations[0]);
    }
    setRunning((r) => !r);
  };

  const reset = () => {
    setRunning(false);
    setPhase(0);
    setCycles(0);
    setCountdown(durations[0]);
  };

  const currentColor = PHASE_COLORS[phase];
  const progress = running ? 1 - (countdown / durations[phase]) : 0;
  const isExpand = phase === 0;

  return (
    <section id="breathe" className="py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-violet-400 text-sm tracking-widest uppercase">Breathe</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Calm Your <span className="gradient-text">Mind & Body</span>
          </h2>
          <p className="text-white/50 mb-12 text-lg">
            Controlled breathing activates your parasympathetic nervous system.
          </p>
        </motion.div>

        {/* Pattern selector */}
        <div className="flex gap-3 justify-center mb-12 flex-wrap">
          {(Object.keys(PATTERNS) as PatternName[]).map((name) => (
            <button
              key={name}
              onClick={() => { setPattern(name); reset(); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                pattern === name
                  ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white"
                  : "glass text-white/50 hover:text-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* 3D orb */}
        <div className="relative flex items-center justify-center mb-10">
          <motion.div
            animate={running ? {
              scale: isExpand ? [1, 1.6] : [1.6, 1],
              boxShadow: isExpand
                ? [`0 0 40px ${currentColor}33`, `0 0 100px ${currentColor}99`]
                : [`0 0 100px ${currentColor}99`, `0 0 40px ${currentColor}33`],
            } : { scale: 1 }}
            transition={{ duration: durations[phase], ease: "easeInOut" }}
            className="w-48 h-48 rounded-full flex items-center justify-center"
            style={{ background: `radial-gradient(circle, ${currentColor}40, ${currentColor}10)`, border: `2px solid ${currentColor}60` }}
          >
            <div className="text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-2xl font-bold"
                  style={{ color: currentColor }}
                >
                  {PHASES[phase]}
                </motion.div>
              </AnimatePresence>
              <div className="text-5xl font-bold text-white mt-1">{countdown}</div>
            </div>
          </motion.div>

          {/* Ring progress */}
          <svg className="absolute w-56 h-56 -rotate-90" viewBox="0 0 224 224">
            <circle cx="112" cy="112" r="104" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
            <motion.circle
              cx="112" cy="112" r="104"
              fill="none"
              stroke={currentColor}
              strokeWidth="3"
              strokeDasharray={`${2 * Math.PI * 104}`}
              strokeDashoffset={`${2 * Math.PI * 104 * (1 - progress)}`}
              strokeLinecap="round"
              transition={{ duration: 0.5 }}
            />
          </svg>
        </div>

        <div className="text-white/40 text-sm mb-8">Cycles completed: {cycles}</div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={toggle}
            className="px-10 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold hover:opacity-90 transition-all hover:scale-105"
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            onClick={reset}
            className="px-8 py-3 rounded-full glass text-white/60 font-medium hover:text-white transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
