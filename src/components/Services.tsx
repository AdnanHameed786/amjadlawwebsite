"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CircleCheck, Search, X } from "lucide-react";
import { categories, services, type CategoryId } from "@/lib/site";
import { openAssistant, prefillCallback } from "@/lib/events";
import { ICONS } from "./icons";

export default function Services() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");

  useEffect(() => {
    const onSearch = (e: Event) => {
      const d = (e as CustomEvent<{ query: string; category: CategoryId | "all" }>).detail;
      setQuery(d.query ?? "");
      setCat(d.category ?? "all");
    };
    window.addEventListener("alj:search", onSearch);
    return () => window.removeEventListener("alj:search", onSearch);
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (!q) return true;
      const hay = [s.title, s.desc, ...s.points, ...s.keywords].join(" ").toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [query, cat]);

  return (
    <section id="services" className="scroll-mt-20 bg-cream py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="rule-gold mb-4" />
            <h2 className="font-display text-4xl text-forest sm:text-5xl">Our services</h2>
            <p className="mt-4 text-lg text-muted">
              Three practice areas, one trusted office. Pick a service to request a call back, or ask Ayesha anything.
            </p>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              aria-label="Filter services"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter services…"
              className="w-full rounded-full border border-sand bg-paper py-3 pl-10 pr-10 focus:border-gold focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
                aria-label="Clear filter"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
          {[{ id: "all" as const, short: "All services", letter: "" }, ...categories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                cat === c.id ? "bg-forest text-cream" : "bg-paper text-forest hover:bg-sand"
              }`}
            >
              {c.letter && <span className="mr-2 text-gold">{c.letter}</span>}
              {c.short}
            </button>
          ))}
        </div>

        {cat !== "all" && (
          <p className="mt-5 text-muted">{categories.find((c) => c.id === cat)?.blurb}</p>
        )}

        {list.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-sand bg-paper p-10 text-center">
            <p className="font-display text-2xl text-forest">No exact match for “{query}”.</p>
            <p className="mt-2 text-muted">Ayesha can still help — just describe what you need.</p>
            <button
              onClick={() => openAssistant("chat")}
              className="mt-6 rounded-full bg-forest px-6 py-3 font-semibold text-cream hover:bg-pine"
            >
              Ask Ayesha
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => {
              const Icon = ICONS[s.icon];
              const c = categories.find((x) => x.id === s.category)!;
              return (
                <article
                  key={s.id}
                  className="group flex flex-col rounded-2xl border border-sand bg-paper p-6 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-forest/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest text-gold-2">
                      {Icon && <Icon className="h-6 w-6" aria-hidden />}
                    </span>
                    {s.badge && (
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-[#8a6a1f]">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted">
                    {c.letter} · {c.short}
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-snug text-forest">{s.title}</h3>
                  <p className="mt-3 text-[15px] text-muted">{s.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-ink/80">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-pine" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center gap-3 pt-6">
                    <button
                      onClick={() => prefillCallback(s.title)}
                      className="flex items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-pine"
                    >
                      Request this <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                    <button
                      onClick={() => openAssistant("chat")}
                      className="text-sm font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      Ask Ayesha
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
