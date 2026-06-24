"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Features", "Breathe", "Mood", "Journal", "Resources"];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-sm font-bold">N</div>
          <span className="font-semibold text-lg tracking-tight">New You</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#breathe"
          className="hidden md:inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          Start Journey
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white/70">
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-6 h-0.5 bg-current"></div>
        </button>
      </div>

      {open && (
        <div className="md:hidden glass px-6 pb-4 flex flex-col gap-4">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-white/70">
              {link}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
