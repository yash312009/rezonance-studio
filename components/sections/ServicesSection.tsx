"use client";

import { AudioWaveform, Clapperboard, GraduationCap, Mic, Music2, Radio, Camera, Video, WandSparkles, Film, Building2 } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ServiceCategory = {
  title: string;
  services: { name: string; description: string; icon: React.ComponentType<{ className?: string }> }[];
};

const categories: ServiceCategory[] = [
  {
    title: "Audio Production",
    services: [
      { name: "Music Recording", description: "Studio-grade vocal and instrument recording.", icon: Mic },
      { name: "Dubbing & Voice Over", description: "Broadcast-ready dubbing and voice direction.", icon: Radio },
      { name: "Pre-Mix", description: "Immersive surround pre-mix for film and OTT.", icon: AudioWaveform },
      { name: "BGM & Sound Design", description: "Original background music and sonic identity.", icon: Music2 }
    ]
  },
  {
    title: "Video & Film",
    services: [
      { name: "Video Editing", description: "Story-driven edits with modern pacing.", icon: Video },
      { name: "VFX", description: "Stylized and technical visual effects support.", icon: WandSparkles },
      { name: "Film & Short Film", description: "Production support from concept to screen.", icon: Film },
      { name: "Music Videos", description: "Cinematic music video production.", icon: Clapperboard },
      { name: "Corporate Films", description: "Brand films and professional communication videos.", icon: Building2 },
      { name: "Photography", description: "Creative and commercial photography services.", icon: Camera }
    ]
  },
  {
    title: "Academy",
    services: [
      {
        name: "Instrument & Media Training",
        description: "Professional classes across instruments and media production.",
        icon: GraduationCap
      },
      {
        name: "Video Course",
        description: "Practical training in editing workflows and visual storytelling.",
        icon: Video
      },
      {
        name: "Audio Course",
        description: "Hands-on learning in recording, mixing, and sound engineering.",
        icon: AudioWaveform
      }
    ]
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="section-shell space-y-10">
        <SectionHeading
          eyebrow="Services"
          title="Production and Learning, Built for Modern Creators"
          description="Explore integrated services across audio, film, and professional media education."
        />
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <FadeIn key={category.title} delay={categoryIndex * 0.08}>
              <div>
                <h3 className="mb-5 text-xl font-semibold text-white drop-shadow-md">{category.title}</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.services.map((service) => (
                    <article
                      key={service.name}
                      className="glass-panel group rounded-2xl p-5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white/30 hover:bg-slate-800/40 hover:shadow-neon"
                    >
                      <service.icon className="mb-4 h-6 w-6 text-neonBlue" />
                      <h4 className="text-base font-semibold text-white drop-shadow-md">{service.name}</h4>
                      <p className="mt-2 text-sm text-slate-300">{service.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
