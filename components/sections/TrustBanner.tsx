"use client";

import { motion } from "framer-motion";

const items = [
  "⭐⭐⭐⭐⭐ 4.8/5 Rating on Google (221+ Verified Reviews)",
  "Founded in 2018",
  "11-50 Media Experts"
];

export function TrustBanner() {
  return (
    <section className="border-y border-white/10 border-l-white/20 border-t-white/20 bg-blue-950/20 py-5 backdrop-blur-xl">
      <div className="section-shell overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="flex min-w-max gap-10 text-sm font-medium text-slate-200"
        >
          {[...items, ...items, ...items].map((item, idx) => (
            <span key={`${item}-${idx}`}>• {item}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
