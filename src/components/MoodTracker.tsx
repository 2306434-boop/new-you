"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MOODS = [
  { emoji: "😄", label: "Great", color: "#22c55e", value: 5 },
  { emoji: "🙂", label: "Good", color: "#6ee7f7", value: 4 },
  { emoji: "😐", label: "Okay", color: "#fbbf24", value: 3 },
  { emoji: "😔", label: "Low", color: "#f97316", value: 2 },
  { emoji: "😰", label: "Rough", color: "#ef4444", value: 1 },
];

const TAGS = ["Anxious", "Grateful", "Tired", "Energetic", "Focused", "Overwhelmed", "Peaceful", "Sad", "Hopeful", "Irritated"];

type Entry = { mood: typeof MOODS[0]; tags: string[]; note: string; time: string };

export default function MoodTracker() {
  const [selected, setSelected] = useState<typeof MOODS[0] | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (t: string) =>
    setTags((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  const submit = () => {
    if (!selected) return;
    setEntries((prev) => [
      { mood: selected, tags, note, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ...prev.slice(0, 6),
    ]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelected(null);
      setTags([]);
      setNote("");
    }, 2000);
  };

  return (
    <section id="mood" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-pink-400 text-sm tracking-widest uppercase">Mood Tracker</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            How Are You <span className="gradient-text">Feeling?</span>
          </h2>
          <p className="text-white/50 text-lg">Track your emotional patterns over time.</p>
        </motion.div>

        <div className="glass rounded-3xl p-8 glow-border">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="done"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">✨</div>
                <p className="text-xl font-semibold text-white">Logged! Keep going.</p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-white/60 text-sm mb-6 text-center">Select your current mood</p>
                <div className="flex justify-center gap-4 mb-8 flex-wrap">
                  {MOODS.map((m) => (
                    <button
                      key={m.label}
                      onClick={() => setSelected(m)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${
                        selected?.label === m.label ? "scale-110" : "opacity-60 hover:opacity-100"
                      }`}
                      style={selected?.label === m.label ? { background: `${m.color}20`, border: `1px solid ${m.color}60` } : {}}
                    >
                      <span className="text-3xl">{m.emoji}</span>
                      <span className="text-xs text-white/60">{m.label}</span>
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {selected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p className="text-white/50 text-sm mb-3">What&apos;s contributing to this feeling?</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {TAGS.map((t) => (
                          <button
                            key={t}
                            onClick={() => toggleTag(t)}
                            className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                              tags.includes(t)
                                ? "bg-violet-500/30 border border-violet-500/60 text-violet-300"
                                : "glass text-white/50 hover:text-white"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Add a note (optional)..."
                        rows={3}
                        className="w-full glass rounded-xl px-4 py-3 text-sm text-white/80 placeholder-white/30 outline-none focus:border-violet-500/50 resize-none mb-6 border border-white/10"
                      />

                      <button
                        onClick={submit}
                        className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold hover:opacity-90 transition-all"
                      >
                        Log Mood
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Recent entries */}
        {entries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <h3 className="text-white/50 text-sm mb-4 uppercase tracking-widest">Recent Entries</h3>
            <div className="flex flex-col gap-3">
              {entries.map((e, i) => (
                <div key={i} className="glass rounded-xl px-4 py-3 flex items-center gap-4">
                  <span className="text-2xl">{e.mood.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium" style={{ color: e.mood.color }}>{e.mood.label}</span>
                      {e.tags.slice(0, 3).map((t) => (
                        <span key={t} className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                    {e.note && <p className="text-xs text-white/40 mt-0.5">{e.note}</p>}
                  </div>
                  <span className="text-xs text-white/30">{e.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
