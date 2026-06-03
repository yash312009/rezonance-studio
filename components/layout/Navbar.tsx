"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(navItems[0].href);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));

    const updateActiveSection = () => {
      const scrollTarget = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(sectionIds[i]);
        if (!section) continue;
        if (section.offsetTop <= scrollTarget) {
          setActiveHref(`#${sectionIds[i]}`);
          return;
        }
      }

      setActiveHref(navItems[0].href);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 border-l-white/20 border-t-white/20 bg-slate-900/30 shadow-glass backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-wide text-white drop-shadow-md">
          Rezonance <span className="text-neonBlue">Studio</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                activeHref === item.href
                  ? "text-neonBlue drop-shadow-[0_0_10px_rgba(0,229,255,0.45)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-neonBlue px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-neon"
          >
            Book Now
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-100 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 border-l-white/20 border-t-white/20 bg-slate-900/30 backdrop-blur-xl md:hidden"
          >
            <div className="section-shell py-4">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setOpen(false);
                    }}
                    className={`rounded-md px-3 py-2 text-sm transition ${
                      activeHref === item.href
                        ? "bg-slate-800/40 text-neonBlue"
                        : "text-slate-200 hover:bg-slate-800/40 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
