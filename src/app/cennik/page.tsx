"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Eyebrow } from "@/components/cards";
import { addToPlan } from "@/components/chrome";
import { BOOKSY, categories, formatPLN } from "@/lib/data";

export default function Cennik() {
  const [query, setQuery] = useState("");
  const total = categories.reduce((a, c) => a + c.services.length, 0);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Cennik · Booksy</Eyebrow>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display type-h1">
          Ceny bez<br /><span className="italic text-burgundy">gwiazdek.</span>
        </h1>
        <p className="max-w-md text-espresso/70 leading-relaxed">
          {total}{" "}usług z aktualnego cennika Booksy gabinetu w Owińskiej. Ostateczny koszt ustalamy po konsultacji,
          bo zależy od zakresu zabiegu.
        </p>
      </div>

      <label className="sticky-search mt-10 flex max-w-2xl items-center gap-3 rounded-full border border-espresso/10 px-6 py-4 shadow-lg shadow-espresso/10">
        <Search className="size-5 text-espresso/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj usługi, np. usta, HIFU, egzosomy…"
          className="w-full bg-transparent font-semibold outline-none placeholder:text-espresso/70"
        />
      </label>

      <div className="mt-10 space-y-4">
        {categories.map((c, ci) => {
          const rows = c.services.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
          if (!rows.length) return null;
          return (
            <details key={c.id} id={c.id} open={query !== "" || ci === 0} className="group rounded-[28px] bg-cream px-6 py-2 sm:px-8">
              <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-5 gap-y-1 py-5">
                <h2 className="font-display type-h3">{c.name}</h2>
                <p className="text-espresso/70">{c.tagline}</p>
                <span className="ml-auto flex items-center gap-3 text-sm font-bold text-burgundy">
                  {rows.length} usług
                  <span className="grid size-9 place-items-center rounded-full border border-espresso/15 text-xl transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <div className="grid gap-x-12 pb-4 lg:grid-cols-2">
                {rows.map((s) => (
                  <div key={s.name} className="flex items-center justify-between gap-4 border-b border-espresso/10 py-4">
                    <div>
                      <p className="font-bold leading-snug">{s.name}</p>
                      <p className="text-sm text-espresso/68">{s.duration}</p>
                      {s.note && <p className="text-sm text-espresso/70 mt-1 max-w-md">{s.note}</p>}
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-display text-xl whitespace-nowrap">{formatPLN(s.price)}</span>
                      <button
                        onClick={() => addToPlan({ name: s.name, price: s.price, duration: s.duration })}
                        className="grid size-10 place-items-center rounded-full border border-espresso/20 hover:bg-espresso hover:text-ivory transition"
                        aria-label={`Dodaj ${s.name} do planu wizyty`}
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
      </div>

      <div className="mt-10 rounded-[32px] bg-espresso p-7 sm:p-10 text-ivory flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="font-display type-h3">Nie wiesz, co wybrać?</h2>
          <p className="mt-2 text-ivory/75">Konsultacja 120 zł. Plan, cena i termin w 30 minut.</p>
        </div>
        <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-light">
          Umów konsultację
        </a>
      </div>
    </div>
  );
}
