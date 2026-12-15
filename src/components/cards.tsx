"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, Plus, Star } from "lucide-react";
import { useState } from "react";
import { BOOKSY, formatPLN, type Treatment } from "@/lib/data";
import { addToPlan } from "./chrome";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] uppercase ${light ? "text-goldlight" : "text-burgundy"}`}>
      <span className="h-px w-10 bg-gold" /> {children}
    </p>
  );
}

/** Service card modelled on the supplied Lumora reference:
    glass pill tags, star rating, image dissolving into a dark panel,
    serif headline, spaced brand line and a white pill CTA. */
export function ServiceCard({ t, tall = false }: { t: Treatment; tall?: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <article className={`group relative overflow-hidden rounded-[28px] bg-espresso text-ivory shadow-xl shadow-espresso/20 ${tall ? "min-h-[560px]" : "min-h-[500px]"} flex flex-col`}>
      <div className="absolute inset-0">
        <Image src={t.image} alt={t.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover object-center transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/25 via-transparent to-espresso via-55%" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#1d120c] via-[#1d120c]/92 to-transparent" />
      </div>

      <div className="relative flex items-start justify-between gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {t.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/25 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              {tag}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1.5 text-sm font-bold text-white backdrop-blur-md">
          <Star className="size-4 fill-white" /> {t.rating}
        </span>
      </div>

      <div className="relative mt-auto p-6 pt-40">
        <div className="mb-4 flex justify-center gap-1.5" aria-hidden>
          <span className="h-1.5 w-5 rounded-full bg-white" />
          <span className="size-1.5 rounded-full bg-white/50" />
          <span className="size-1.5 rounded-full bg-white/50" />
          <span className="size-1.5 rounded-full bg-white/50" />
        </div>
        <Link href={`/zabiegi/${t.slug}`}>
          <h3 className="font-display text-[30px] leading-[1.08] font-medium">{t.headline}</h3>
        </Link>
        <p className="mt-2.5 text-sm leading-relaxed text-ivory/80 line-clamp-2">{t.description}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.32em] uppercase text-goldlight">{t.name}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-ivory/75">
              <Clock className="size-4" /> {t.duration}
            </p>
          </div>
          <p className="text-right">
            <span className="block text-[11px] uppercase tracking-widest text-ivory/60">od</span>
            <span className="font-display text-2xl">{formatPLN(t.price)}</span>
          </p>
        </div>
        <div className="mt-5 flex gap-2.5">
          <a
            href={BOOKSY}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-full bg-white py-3.5 text-center font-bold text-espresso transition hover:bg-goldlight"
          >
            Umów wizytę
          </a>
          <button
            onClick={() => {
              addToPlan({ name: t.name, price: t.price, duration: t.duration });
              setAdded(true);
            }}
            className="grid size-[52px] shrink-0 place-items-center rounded-full border border-white/40 text-white backdrop-blur transition hover:bg-white hover:text-espresso"
            aria-label={`Dodaj ${t.name} do planu wizyty`}
            title="Dodaj do planu wizyty"
          >
            {added ? <Check className="size-5" /> : <Plus className="size-5" />}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold transition ${
        light ? "bg-white text-espresso hover:bg-goldlight" : "bg-espresso text-ivory hover:bg-burgundy"
      }`}
    >
      {children} <ArrowRight className="size-4" />
    </Link>
  );
}

export function GhostLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  const external = href.startsWith("http");
  const cls = `inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-bold transition ${
    light ? "border-white/40 text-white hover:bg-white hover:text-espresso" : "border-espresso/25 hover:border-espresso"
  }`;
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {children} <ArrowUpRight className="size-4" />
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children} <ArrowUpRight className="size-4" />
    </Link>
  );
}
