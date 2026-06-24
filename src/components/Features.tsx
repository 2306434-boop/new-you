"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🫁",
    title: "Breathing Exercises",
    desc: "Guided box breathing and 4-7-8 patterns to calm your nervous system in minutes.",
    color: "from-cyan-500/20 to-cyan-500/5",
    border: "border-cyan-500/20",
  },
  {
    icon: "🧠",
    title: "Mood Tracker",
    desc: "Log your emotions daily and visualize patterns to gain deep self-awareness.",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/20",
  },
  {
    icon: "📓",
    title: "Guided Journal",
    desc: "Reflective prompts and free-write sessions to process thoughts and cultivate gratitude.",
    color: "from-pink-500/20 to-pink-500/5",
    border: "border-pink-500/20",
  },
  {
    icon: "🌙",
    title: "Sleep Sounds",
    desc: "Immersive soundscapes — rain, forest, ocean — to guide you into restful sleep.",
    color: "from-indigo-500/20 to-indigo-500/5",
    border: "border-indigo-500/20",
  },
  {
    icon: "🧘",
    title: "Meditation Timer",
    desc: "Simple, distraction-free timer with optional bells to anchor your practice.",
    color: "from-emerald-500/20 to-emerald-500/5",
    border: "border-emerald-500/20",
  },
  {
    icon: "💬",
    title: "Crisis Resources",
    desc: "Immediate access to hotlines and professional help when you need it most.",
    color: "from-rose-500/20 to-rose-500/5",
    border: "border-rose-500/20",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-cyan-400 text-sm tracking-widest uppercase">Everything You Need</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
            Tools for Your <span className="gradient-text">Inner World</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            A complete wellness ecosystem built with care and backed by science.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`rounded-2xl p-6 bg-gradient-to-br ${f.color} border ${f.border} cursor-default transition-all duration-300`}
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
