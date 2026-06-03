"use client";

import { Music, PhoneCall, Sparkles, Users, Mic2, Heart, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const jamFormats = ["Live Music", "Poetry", "Open Art", "Improv Jams"];

const bandFeatures = [
  {
    icon: Music,
    title: "The House Band",
    desc: "Powered by 'The Last Note Band', delivering live backing tracks, raw grooves, and collaborative experimental sets."
  },
  {
    icon: Mic2,
    title: "Open Stage Policy",
    desc: "A completely open platform where independent musicians, poets, and visual artists can share the stage and jam live."
  },
  {
    icon: Sparkles,
    title: "Spotlight Moments",
    desc: "Dedicated segments featuring raw acoustic acts, intense crowd call-and-response highlights, and artist standouts."
  },
  {
    icon: Users,
    title: "Creator Network",
    desc: "A casual, high-energy networking ecosystem for Pune's underground musicians, session players, and songwriters."
  }
];

export function JamNightsSection() {
  return (
    <section id="events" className="py-20 relative overflow-hidden">
      <div className="section-shell grid gap-8 lg:grid-cols-2">
        
        {/* Left Side: Creative Band & Night Overview */}
        <FadeIn className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <SectionHeading
              eyebrow="Community & Culture"
              title="Jam Nights by The Last Note Band"
              description="More than a studio, Rezonance is a cultural hub. We curate open-format performance nights where raw talent meets professional stage energy."
            />
            
            {/* Creative Feature Grid replacing Date & Time */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {bandFeatures.map((feature, index) => (
                <div 
                  key={index} 
                  className="rounded-xl border border-white/5 border-l-white/10 border-t-white/10 bg-blue-950/10 p-4 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-blue-950/20"
                >
                  <div className="flex items-center gap-2 text-neonBlue mb-2">
                    <feature.icon className="h-4 w-4" />
                    <h4 className="text-sm font-semibold text-white drop-shadow-md">{feature.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Format Tags */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-white/5 pt-4">
            {jamFormats.map((format) => (
              <span
                key={format}
                className="rounded-full border border-neonBlue/40 bg-neonBlue/5 px-3 py-1 text-xs font-medium tracking-wide text-neonBlue transition-colors hover:bg-neonBlue/10"
              >
                {format}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Right Side: Showcase Poster & Organizing Crew Contacts */}
        <FadeIn delay={0.1} className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs uppercase tracking-[0.14em] text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-neonBlue" />
              <span>The last note band</span>
            </div>
            <h3 className="text-xl font-semibold text-white drop-shadow-md">On-Stage Location</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Event locations are not fixed and may vary for each show. Venue details will be shared prior to the event.

            </p>

            {/* Crew Booking/Inquiry Contacts */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+919422200469"
                className="flex items-center gap-3 rounded-xl border border-white/5 border-l-white/10 border-t-white/10 bg-blue-950/10 px-4 py-3 text-sm text-slate-200 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:bg-slate-800/40 hover:text-neonBlue"
              >
                <PhoneCall className="h-4 w-4 text-neonBlue" />
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Connect with</p>
                  <p className="font-semibold text-white">Ganesh: +91 94222 00469</p>
                </div>
              </a>
              <a
                href="tel:+917620718570"
                className="flex items-center gap-3 rounded-xl border border-white/5 border-l-white/10 border-t-white/10 bg-blue-950/10 px-4 py-3 text-sm text-slate-200 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:bg-slate-800/40 hover:text-neonBlue"
              >
                <PhoneCall className="h-4 w-4 text-neonBlue" />
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Connect with</p>
                  <p className="font-semibold text-white">Vishal: +91 76207 18570</p>
                </div>
              </a>
            </div>
          </div>

          {/* Visual Poster Frame */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 group relative shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30 pointer-events-none z-10" />
            <img
              src="/images/jam-nights-poster.jpg"
              alt="Jam Nights poster by The Last Note Band"
              className="h-full max-h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-102"
            />
          </div>
          
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <Heart className="h-3.5 w-3.5 text-neonBlue animate-pulse" />
            <span>Bring your instrument, grab the mic, or simply sit back and experience the art.</span>
          </p>
        </FadeIn>
        
      </div>
    </section>
  );
}