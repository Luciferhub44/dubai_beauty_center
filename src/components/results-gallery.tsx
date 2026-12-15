"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { results } from "@/lib/data";

const FILTERS = ["Wszystkie", "Usta", "Wolumetria", "Skóra i ciało"] as const;

function bucket(title: string) {
  if (/ust/i.test(title)) return "Usta";
  if (/wolumetr|żuchw|jolie|owal/i.test(title)) return "Wolumetria";
  return "Skóra i ciało";
}

export default function ResultsGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Wszystkie");
  const [open, setOpen] = useState<number | null>(null);
  const shown = results.filter((r) => filter === "Wszystkie" || bucket(r.title) === filter);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              filter === f ? "bg-espresso text-ivory" : "bg-white text-espresso/75 ring-1 ring-espresso/10 hover:bg-sand"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <article key={r.title} className="lift group overflow-hidden rounded-[28px] bg-white shadow-lg shadow-espresso/5">
            <button onClick={() => setOpen(results.indexOf(r))} className="relative block aspect-[4/3] w-full overflow-hidden" aria-label={`Powiększ: ${r.title}`}>
              <Image src={r.image} alt={`${r.title}, przed i po`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-espresso/70 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">Przed / Po</span>
            </button>
            <div className="p-6">
              <p className="type-eyebrow text-burgundy">{r.area}</p>
              <h2 className="font-display type-h3 mt-1">{r.title}</h2>
              <p className="mt-2 leading-relaxed text-espresso/72">{r.text}</p>
            </div>
          </article>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-espresso/85 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={results[open].title}>
          <button className="absolute inset-0" onClick={() => setOpen(null)} aria-label="Zamknij" />
          <figure className="relative w-full max-w-3xl overflow-hidden rounded-[28px] bg-cream">
            <div className="relative aspect-[4/3]">
              <Image src={results[open].image} alt={`${results[open].title}, przed i po`} fill sizes="90vw" className="object-cover" />
            </div>
            <figcaption className="p-6">
              <p className="type-eyebrow text-burgundy">{results[open].area}</p>
              <h2 className="font-display type-h3 mt-1">{results[open].title}</h2>
              <p className="mt-2 leading-relaxed text-espresso/72">{results[open].text}</p>
            </figcaption>
            <button onClick={() => setOpen(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white shadow-lg" aria-label="Zamknij podgląd">
              <X className="size-5" />
            </button>
          </figure>
        </div>
      )}
    </>
  );
}
