"use client";

import { motion } from "framer-motion";

const hotlines = [
  { name: "988 Suicide & Crisis Lifeline", contact: "Call or text 988", region: "US" },
  { name: "Crisis Text Line", contact: "Text HOME to 741741", region: "US/UK/CA" },
  { name: "SAMHSA Helpline", contact: "1-800-662-4357", region: "US" },
  { name: "International Association for Suicide Prevention", contact: "iasp.info/resources/Crisis_Centres", region: "Global" },
];

const apps = [
  { name: "Headspace", desc: "Guided meditation & mindfulness", icon: "🧘" },
  { name: "Calm", desc: "Sleep, meditation & relaxation", icon: "🌙" },
  { name: "Woebot", desc: "AI-based CBT conversations", icon: "🤖" },
  { name: "Daylio", desc: "Micro-journal & mood tracker", icon: "📊" },
];

export default function Resources() {
  return (
    <section id="resources" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-rose-400 text-sm tracking-widest uppercase">Support</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            You&apos;re Not <span className="gradient-text">Alone</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            If you&apos;re struggling, help is available 24/7. Reaching out is a sign of strength.
          </p>
        </motion.div>

        {/* Crisis hotlines */}
        <div className="glass rounded-3xl p-8 mb-10 border border-rose-500/20 bg-rose-500/5">
          <h3 className="text-lg font-semibold text-rose-400 mb-6">Crisis Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hotlines.map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5"
              >
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white/90">{h.name}</p>
                  <p className="text-sm text-rose-300 font-mono mt-0.5">{h.contact}</p>
                  <p className="text-xs text-white/30 mt-0.5">{h.region}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommended apps */}
        <h3 className="text-white/50 text-sm uppercase tracking-widest mb-6">Recommended Apps</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {apps.map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 text-center cursor-default"
            >
              <div className="text-3xl mb-3">{app.icon}</div>
              <p className="font-medium text-sm">{app.name}</p>
              <p className="text-xs text-white/40 mt-1">{app.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
