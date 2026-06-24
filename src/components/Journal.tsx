"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROMPTS = [
  "What are three things you're grateful for today?",
  "What's one thing you want to let go of?",
  "Describe a moment today when you felt at peace.",
  "What would you tell your younger self right now?",
  "What does your ideal mental health day look like?",
  "What's one small win you can celebrate?",
  "What emotion is asking for your attention today?",
  "What boundaries do you need to set or maintain?",
];

export default function Journal() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<{ prompt: string; text: string }[]>([]);
  const [done, setDone] = useState(false);

  const save = () => {
    if (!text.trim()) return;
    setSaved((p) => [{ prompt: PROMPTS[promptIdx], text }, ...p.slice(0, 4)]);
    setDone(true);
    setTimeout(() => { setDone(false); setText(""); }, 1800);
  };

  const newPrompt = () => setPromptIdx((i) => (i + 1) % PROMPTS.length);

  return (
    <section id="journal" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm tracking-widest uppercase">Journal</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Write It <span className="gradient-text">Out</span>
          </h2>
          <p className="text-white/50 text-lg">Journaling reduces stress and builds self-understanding.</p>
        </motion.div>

        <div className="glass rounded-3xl p-8 glow-border">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Today&apos;s Prompt</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={promptIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-lg font-medium text-white/90 leading-snug"
                >
                  {PROMPTS[promptIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
            <button
              onClick={newPrompt}
              className="ml-4 mt-1 px-3 py-1.5 rounded-full glass text-xs text-white/50 hover:text-white transition-colors"
            >
              New prompt ↻
            </button>
          </div>

          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="saved"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10"
              >
                <div className="text-5xl mb-3">📝</div>
                <p className="text-white font-semibold">Entry saved</p>
              </motion.div>
            ) : (
              <motion.div key="write" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Start writing freely — this is your space..."
                  rows={7}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/80 placeholder-white/25 outline-none focus:border-emerald-500/50 resize-none mb-4 leading-relaxed"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/30">{text.length} characters</span>
                  <button
                    onClick={save}
                    disabled={!text.trim()}
                    className="px-8 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-sm font-semibold disabled:opacity-40 hover:opacity-90 transition-all"
                  >
                    Save Entry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {saved.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-white/40 text-xs uppercase tracking-widest">Past Entries</h3>
            {saved.map((e, i) => (
              <div key={i} className="glass rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1 italic">&ldquo;{e.prompt}&rdquo;</p>
                <p className="text-sm text-white/70 leading-relaxed line-clamp-3">{e.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
