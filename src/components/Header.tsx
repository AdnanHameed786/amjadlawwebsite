"use client";

import { useEffect, useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { FIRM, PHONE_DISPLAY } from "@/lib/site";
import { openAssistant } from "@/lib/events";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "bg-forest/95 shadow-lg shadow-black/10 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-cream">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 font-display text-lg text-gold-2">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg">{FIRM}</span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-2/80">Tax · Travel · Digital</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-cream/80 transition hover:text-gold-2">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${PHONE_DISPLAY.replace(/-/g, "")}`} className="text-sm text-cream/80 hover:text-gold-2">
            {PHONE_DISPLAY}
          </a>
          <button
            onClick={() => openAssistant("voice")}
            className="flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-forest transition hover:bg-gold-2"
          >
            <PhoneCall className="h-4 w-4" aria-hidden /> Call Ayesha
          </button>
        </div>

        <button
          className="rounded-md p-2 text-cream md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 pb-5 md:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-cream/90"
            >
              {n.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              openAssistant("voice");
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 font-semibold text-forest"
          >
            <PhoneCall className="h-4 w-4" aria-hidden /> Call Ayesha
          </button>
        </nav>
      )}
    </header>
  );
}
