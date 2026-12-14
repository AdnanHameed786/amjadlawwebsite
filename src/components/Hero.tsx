"use client";

import { useState } from "react";
import { MessageCircle, PhoneCall, Search, ShieldCheck } from "lucide-react";
import { CONSULTANT, CONSULTANT_TITLE, categories, heroPhoto, type CategoryId } from "@/lib/site";
import { openAssistant, searchServices } from "@/lib/events";
import SafeImage from "./SafeImage";

export default function Hero() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");

  return (
    <section id="top" className="relative overflow-hidden bg-forest pb-20 pt-32 text-cream lg:pb-28 lg:pt-40">
      <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-pine/40 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div className="rise">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold-2">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Tax Bar Association Member · Faisalabad
          </p>
          <h1 className="font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            Tax, corporate &amp; travel matters —{" "}
            <em className="font-normal italic text-gold-2">handled properly</em>, from one chamber.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/75">
            FBR registrations and returns, filer status, trademarks, study abroad, visas, Hajj &amp; Umrah, and
            digital growth for your business — guided personally by {CONSULTANT}.
          </p>
          <p className="urdu mt-3 max-w-xl text-lg text-gold-2/90" lang="ur" dir="rtl">
            ٹیکس، کمپنی رجسٹریشن، ویزا اور عمرہ — ایک ہی جگہ، مکمل رہنمائی۔
          </p>

          <form
            className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-paper p-2 shadow-2xl shadow-black/30 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              searchServices(q, cat);
            }}
          >
            <label className="sr-only" htmlFor="hero-search">
              Search services
            </label>
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-5 w-5 text-muted" aria-hidden />
              <input
                id="hero-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="NTN, tax return, study visa, Umrah…"
                className="w-full bg-transparent py-3 text-ink placeholder:text-muted/70 focus:outline-none"
              />
            </div>
            <select
              aria-label="Category"
              value={cat}
              onChange={(e) => setCat(e.target.value as CategoryId | "all")}
              className="rounded-xl bg-sand/60 px-3 py-3 text-sm text-ink focus:outline-none"
            >
              <option value="all">All services</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.short}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-forest px-6 py-3 font-semibold text-cream transition hover:bg-pine">
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => openAssistant("voice")}
              className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-forest transition hover:bg-gold-2"
            >
              <PhoneCall className="h-5 w-5" aria-hidden /> Talk to Ayesha
            </button>
            <button
              onClick={() => openAssistant("chat")}
              className="flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 font-semibold text-cream transition hover:border-gold-2 hover:text-gold-2"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Chat with Ayesha
            </button>
          </div>
          <p className="mt-3 text-sm text-cream/55">
            Ayesha, our AI assistant, answers 24/7 in Urdu &amp; English when Adnan sahab is busy.
          </p>
        </div>

        <div className="rise relative mx-auto w-full max-w-sm [animation-delay:150ms] lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" aria-hidden />
          <SafeImage
            src={heroPhoto.src}
            alt={`${CONSULTANT}, ${CONSULTANT_TITLE}`}
            label={CONSULTANT}
            className="aspect-[4/5] w-full rounded-[1.6rem] shadow-2xl shadow-black/40"
          />
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-paper px-5 py-4 text-ink shadow-xl sm:-left-8">
            <p className="font-display text-lg">{CONSULTANT}</p>
            <p className="text-sm text-muted">{CONSULTANT_TITLE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
