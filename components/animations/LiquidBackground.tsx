"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    className:
      "left-[-8rem] top-[-6rem] h-[28rem] w-[28rem] bg-[#00E5FF]/30 blur-[120px] md:h-[34rem] md:w-[34rem]",
    animate: { x: [0, 60, -20, 0], y: [0, 30, -15, 0], scale: [1, 1.08, 0.95, 1] },
    duration: 24
  },
  {
    className:
      "right-[-10rem] top-[18%] h-[24rem] w-[24rem] bg-[#4F46E5]/35 blur-[120px] md:h-[32rem] md:w-[32rem]",
    animate: { x: [0, -80, 30, 0], y: [0, -30, 20, 0], scale: [0.98, 1.1, 1, 0.98] },
    duration: 28
  },
  {
    className:
      "bottom-[-9rem] left-[18%] h-[26rem] w-[26rem] bg-[#38BDF8]/30 blur-[120px] md:h-[33rem] md:w-[33rem]",
    animate: { x: [0, 50, -35, 0], y: [0, -25, 25, 0], scale: [1, 0.94, 1.06, 1] },
    duration: 30
  },
  {
    className:
      "bottom-[-10rem] right-[8%] h-[22rem] w-[22rem] bg-[#00E5FF]/20 blur-[120px] md:h-[30rem] md:w-[30rem]",
    animate: { x: [0, -40, 20, 0], y: [0, 22, -18, 0], scale: [1, 1.05, 0.96, 1] },
    duration: 26
  }
];

export function LiquidBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      {orbs.map((orb, idx) => (
        <motion.div
          key={idx}
          className={`absolute rounded-full will-change-transform ${orb.className}`}
          animate={orb.animate}
          transition={{ repeat: Infinity, duration: orb.duration, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
