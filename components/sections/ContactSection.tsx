"use client";

import { Clock3, MapPinned, PhoneCall } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-2">
        <FadeIn className="glass-panel rounded-2xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Contact"
            title="Visit Rezonance Studio"
            description="Connect with us to schedule recording sessions, production consultations, or academy admissions."
          />
          <div className="mt-8 space-y-5 text-sm text-slate-300 sm:text-base">
            <div className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-5 w-5 text-neonBlue" />
              <div>
                <p className="font-semibold text-white drop-shadow-md">Phone</p>
                <a href="tel:+919422200469" className="transition-colors hover:text-neonBlue">
                  +91 94222 00469
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 text-neonBlue" />
              <div>
                <p className="font-semibold text-white drop-shadow-md">Operating Hours</p>
                <p>09:00 AM - 10:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPinned className="mt-0.5 h-5 w-5 text-neonBlue" />
              <div>
                <p className="font-semibold text-white drop-shadow-md">Address</p>
                <p>
                  Tulsani Heights, 5, Walhekarwadi Road, Green Park Society, Sector 30, Nigdi,
                  Pimpri-Chinchwad, Pune, 411033
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="glass-panel rounded-2xl p-4">
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 shadow-glass">
            <iframe
              title="Rezonance Studio Location"
              src="https://maps.google.com/maps?q=Tulsani%20Heights%2C%205%2C%20Walhekarwadi%20Road%2C%20Green%20Park%20Society%2C%20Sector%2030%2C%20Nigdi%2C%20Pimpri-Chinchwad%2C%20Pune%2C%20411033&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
