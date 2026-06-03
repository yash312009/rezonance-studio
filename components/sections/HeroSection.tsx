"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Cinematic studio setup"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-[#050B14]" />
      </div>
      <div className="section-shell relative z-10 py-20 sm:py-28">
        <FadeIn className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-neonBlue">
            Premium Production House | Pune
          </p>
          <h1 className="text-balance text-4xl font-bold leading-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl">
            Where Sound Meets Vision. From Inspiration to Production.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-blue-100/80 sm:text-lg">
            Rezonance Studio is a premier audio recording studio, film production house, and music academy in Pimpri-Chinchwad, empowering creators with cinematic-quality sound, visuals, and training.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="rounded-full bg-neonBlue px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-neon"
            >
              Book a Session
            </a>
            <a
              href="#academy"
              className="rounded-full border border-white/20 border-l-white/30 border-t-white/30 bg-slate-900/20 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/30 hover:bg-slate-800/40 hover:text-neonBlue"
            >
              Explore Academy
            </a>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
