import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
  { label: "Contact", href: "#contact" }
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/rezonancestudio_official", icon: Instagram },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 border-l-white/20 border-t-white/20 bg-blue-950/20 py-10 backdrop-blur-xl">
      <div className="section-shell flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white drop-shadow-md">
            Rezonance <span className="text-neonBlue">Studio</span>
          </h3>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Premium audio/video production and media academy in Pune.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          {quickLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-300 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="section-shell mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-3">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              className="rounded-full border border-white/15 border-l-white/20 border-t-white/20 bg-blue-950/20 p-2 text-slate-200 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/30 hover:bg-slate-800/40 hover:text-neonBlue hover:shadow-neon"
            >
              <item.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
        <p className="text-xs text-slate-300">
          © {new Date().getFullYear()} Rezonance Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
