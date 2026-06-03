"use client";

import {
  AudioWaveform,
  BadgeCheck,
  Drum,
  Guitar,
  KeyboardMusic,
  Mic2,
  Music2,
  Piano,
  Video,
  Waves,
  Wind
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const classHighlights = [
  { icon: Mic2, label: "Singing / Vocals" },
  { icon: Piano, label: "Piano" },
  { icon: KeyboardMusic, label: "Keyboard" },
  { icon: Guitar, label: "Guitar" },
  { icon: Wind, label: "Flute" },
  { icon: Drum, label: "Tabla" },
  { icon: Music2, label: "Ukulele" },
  { icon: Waves, label: "Pianica" },
  { icon: Piano, label: "Harmonium" },
  { icon: Video, label: "Video Editing Course" },
  { icon: AudioWaveform, label: "Sound Engineering Course" }
];

export function AcademySection() {
  return (
    <section id="academy" className="py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <FadeIn>
          <SectionHeading
            eyebrow="Academy"
            title="Structured Learning in a Real Studio Environment"
            description="Based on our academy offerings, students can learn singing, piano, keyboard, guitar, flute, tabla, ukulele, pianica, harmonium, video editing, and sound engineering with hands-on studio exposure."
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {classHighlights.map((item) => (
              <div
                key={item.label}
                className="glass-panel flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white/30 hover:bg-slate-800/40"
              >
                <item.icon className="h-5 w-5 text-neonBlue" />
                <span className="text-sm font-medium text-slate-100">{item.label}</span>
              </div>
            ))}
          </div>
          <ul className="mt-7 space-y-2 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 text-neonBlue" />
              Professional mentorship from active creators and engineers.
            </li>
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 text-neonBlue" />
              Progress-based curriculum tailored for beginners to advanced learners.
            </li>
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 text-neonBlue" />
              Direct access to studio-grade equipment and practical sessions.
            </li>
          </ul>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="glass-panel overflow-hidden rounded-2xl">
            <img
              src="/images/studio-gear.jpg"
              alt="Students training with studio equipment"
              className="h-full min-h-[340px] w-full object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
