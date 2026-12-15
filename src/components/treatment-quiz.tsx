"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarCheck, RotateCcw } from "lucide-react";
import { BOOKSY, formatPLN, treatments } from "@/lib/data";

const QUESTIONS = [
  {
    key: "concern",
    title: "Co najbardziej chcesz poprawić?",
    options: ["Usta", "Owal i policzki", "Zmarszczki", "Jakość skóry", "Okolica oczu", "Nie wiem, potrzebuję porady"],
  },
  {
    key: "effect",
    title: "Jaki efekt Cię interesuje?",
    options: ["Delikatny, naturalny", "Wyraźny, widoczny", "Kompleksowe odmłodzenie"],
  },
  {
    key: "downtime",
    title: "Ile czasu na regenerację możesz przyjąć?",
    options: ["Wracam do pracy następnego dnia", "Kilka dni luzu jest OK", "Bez ograniczeń"],
  },
  {
    key: "budget",
    title: "Jaki budżet planujesz?",
    options: ["Do 1 000 zł", "1 000 do 2 500 zł", "Powyżej 2 500 zł"],
  },
] as const;

function recommend(a: Record<string, string>) {
  const bySlug = (slug: string) => treatments.find((t) => t.slug === slug)!;
  if (a.concern === "Usta") return bySlug("modelowanie-ust");
  if (a.concern === "Zmarszczki") return bySlug("btx-full-face");
  if (a.concern === "Okolica oczu") return bySlug("stymulator-pod-oczy");
  if (a.concern === "Jakość skóry") return a.budget === "Do 1 000 zł" ? bySlug("konsultacja") : bySlug("egzosomy");
  if (a.effect === "Kompleksowe odmłodzenie" || a.budget === "Powyżej 2 500 zł") return bySlug("pakiet-vip");
  if (a.concern === "Owal i policzki") return a.effect === "Wyraźny, widoczny" ? bySlug("efekt-jolie") : bySlug("wolumetria-full-face");
  return bySlug("konsultacja");
}

export default function TreatmentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [saved, setSaved] = useState(false);
  const done = step >= QUESTIONS.length;
  const rec = done ? recommend(answers) : null;

  return (
    <div className="rounded-[32px] bg-white p-6 text-espresso shadow-xl shadow-espresso/10 sm:p-10">
      {!done ? (
        <>
          <div className="flex items-center justify-between">
            <p className="type-eyebrow text-burgundy">Dobierz zabieg · krok {step + 1} z {QUESTIONS.length}</p>
            <p className="text-sm font-semibold text-espresso/60">{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
            <div className="h-full rounded-full bg-burgundy transition-all duration-500" style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
          </div>
          <h3 className="font-display type-h3 mt-7">{QUESTIONS[step].title}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {QUESTIONS[step].options.map((o) => (
              <button
                key={o}
                onClick={() => {
                  setAnswers({ ...answers, [QUESTIONS[step].key]: o });
                  setStep(step + 1);
                }}
                className="rounded-2xl border border-espresso/12 bg-cream/60 px-5 py-4 text-left font-semibold transition hover:border-burgundy hover:bg-burgundy hover:text-white"
              >
                {o}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="mt-6 inline-flex items-center gap-2 font-bold text-espresso/65 hover:text-espresso">
              <ArrowLeft className="size-4" /> Wstecz
            </button>
          )}
        </>
      ) : (
        rec && (
          <div className="text-center">
            <p className="type-eyebrow text-burgundy">Nasza rekomendacja</p>
            <h3 className="font-display type-h2 mt-3">{rec.headline}</h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-espresso/72">{rec.description}</p>
            <p className="mt-4 font-display type-h3">
              {formatPLN(rec.price)} <span className="text-base text-espresso/60">· {rec.duration} · ★ {rec.rating}</span>
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-primary">
                <CalendarCheck className="size-5" /> Umów wizytę
              </a>
              <Link href={`/zabiegi/${rec.slug}`} className="btn btn-outline">
                Zobacz szczegóły <ArrowRight className="size-4" />
              </Link>
            </div>
            {!saved ? (
              <form
                className="mx-auto mt-7 grid max-w-xl gap-3 rounded-3xl bg-cream p-5 text-left sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  fetch("/api/leads", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      type: "patient", name: contact.name, phone: contact.phone,
                      concern: answers.concern, effect: answers.effect, downtime: answers.downtime,
                      budget: answers.budget, recommendation: rec.name, price: rec.price,
                      source: "patient quiz",
                    }),
                  }).catch(() => {});
                  window.dispatchEvent(new CustomEvent("dbc-track", { detail: { event: "patient_lead" } }));
                  setSaved(true);
                }}
              >
                <p className="font-bold sm:col-span-2">Chcesz, żebyśmy oddzwonili z terminem?</p>
                <input required value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Imię" className="rounded-2xl border border-espresso/12 bg-white px-4 py-3 font-semibold outline-none focus:border-burgundy" />
                <input required type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="Telefon" className="rounded-2xl border border-espresso/12 bg-white px-4 py-3 font-semibold outline-none focus:border-burgundy" />
                <button type="submit" className="btn btn-dark sm:col-span-2">Wyślij i oddzwońcie do mnie</button>
              </form>
            ) : (
              <p className="mx-auto mt-7 max-w-xl rounded-3xl bg-cream p-5 font-semibold">Dziękujemy. Zgłoszenie zapisane, oddzwonimy w godzinach pracy gabinetu.</p>
            )}
            <p className="mt-5 text-sm text-espresso/65">
              Rekomendacja ma charakter orientacyjny. Ostateczny plan ustalamy na konsultacji z analizą skóry.
            </p>
            <button
              onClick={() => { setStep(0); setAnswers({}); }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-espresso/60 underline"
            >
              <RotateCcw className="size-4" /> Zacznij od nowa
            </button>
          </div>
        )
      )}
    </div>
  );
}
