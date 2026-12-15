"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Eyebrow, ServiceCard } from "@/components/cards";
import { addToPlan } from "@/components/chrome";
import { categories, formatPLN, treatments } from "@/lib/data";

export default function Zabiegi() {
  const [cat, setCat] = useState("Wszystkie");
  const [query, setQuery] = useState("");
  const cats = ["Wszystkie", ...Array.from(new Set(treatments.map((t) => t.category)))];
  const shown = treatments.filter(
    (t) => (cat === "Wszystkie" || t.category === cat) && (t.name + t.headline).toLowerCase().includes(query.toLowerCase())
  );
  const priceRows = useMemo(
    () =>
      categories.flatMap((c) =>
        c.services
          .filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
          .map((s) => ({ ...s, category: c.name }))
      ),
    [query]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Zabiegi</Eyebrow>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-[42px] sm:text-6xl lg:text-7xl leading-[0.98] max-w-3xl">
          Wybierz efekt.<br /><span className="italic text-burgundy">My dobierzemy technikę.</span>
        </h1>
        <p className="max-w-md text-espresso/70 leading-relaxed">
          Karty poniżej to najczęściej wybierane zabiegi z cenami z Booksy. Pełna lista ponad 90 usług jest pod nimi
          i na stronie Cennik.
        </p>
      </div>

      <div className="sticky top-16 z-30 mt-10 rounded-[24px] border border-espresso/10 bg-cream p-3 backdrop-blur-xl shadow-lg shadow-espresso/5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="flex flex-1 items-center gap-3 rounded-full bg-white px-5 py-3.5">
            <Search className="size-5 text-espresso/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj: usta, BTX, lifting, egzosomy…"
              className="w-full bg-transparent font-semibold outline-none placeholder:text-espresso/60"
            />
          </label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold transition ${cat === c ? "bg-espresso text-ivory" : "bg-white hover:bg-sand"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((t) => (
            <ServiceCard key={t.slug} t={t} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-3xl bg-cream p-8 text-espresso/70">
          Brak kart dla tego wyszukiwania. Sprawdź listę usług poniżej albo <Link href="/cennik" className="font-bold text-burgundy underline">pełny cennik</Link>.
        </p>
      )}

      <section className="mt-12">
        <Eyebrow>Pełna oferta</Eyebrow>
        <h2 className="font-display mt-3 text-4xl sm:text-5xl">Wszystkie usługi i ceny</h2>
        <p className="mt-3 text-espresso/65">Ceny z Booksy, gabinet Owińska. Przycisk + dodaje usługę do planu wizyty.</p>
        <div className="mt-8 grid gap-x-10 gap-y-1 lg:grid-cols-2">
          {priceRows.map((s) => (
            <div key={`${s.category}-${s.name}`} className="flex items-center justify-between gap-4 border-b border-espresso/10 py-4">
              <div>
                <p className="font-bold leading-snug">{s.name}</p>
                <p className="text-sm text-espresso/55">{s.category} · {s.duration}</p>
                {s.note && <p className="text-sm text-espresso/60 mt-1 max-w-md">{s.note}</p>}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-display text-xl whitespace-nowrap">{formatPLN(s.price)}</span>
                <button
                  onClick={() => addToPlan({ name: s.name, price: s.price, duration: s.duration })}
                  className="grid size-10 place-items-center rounded-full border border-espresso/20 hover:bg-espresso hover:text-ivory transition"
                  aria-label={`Dodaj ${s.name} do planu`}
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
