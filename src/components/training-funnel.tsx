"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, MessageCircle } from "lucide-react";
import { trainingTopics } from "@/lib/data";

type Answers = {
  profession: string;
  experience: string;
  topic: string;
  practice: string;
  clients: string;
  timeline: string;
  financing: string;
  name: string;
  phone: string;
  email: string;
  instagram: string;
  consent: boolean;
};

const initial: Answers = {
  profession: "", experience: "", topic: "", practice: "", clients: "",
  timeline: "", financing: "", name: "", phone: "", email: "", instagram: "", consent: false,
};

const STEPS = ["Kim jesteś", "Doświadczenie", "Temat szkolenia", "Twoja praktyka", "Termin i budżet", "Kontakt"];

function score(a: Answers): number {
  let s = 0;
  s += ({ "Lekarz": 25, "Pielęgniarka / położna": 22, "Kosmetolog": 20, "Kosmetyczka": 14, "Studentka / student": 6, "Inny zawód, zaczynam od zera": 2 } as Record<string, number>)[a.profession] ?? 0;
  s += ({ "Ponad 5 lat": 25, "3 do 5 lat": 20, "1 do 3 lat": 14, "Do 1 roku": 7, "Brak doświadczenia": 0 } as Record<string, number>)[a.experience] ?? 0;
  s += ({ "Własny gabinet": 20, "Pracuję w gabinecie": 14, "Pracuję mobilnie": 10, "Jeszcze nie pracuję z klientkami": 0 } as Record<string, number>)[a.practice] ?? 0;
  s += ({ "Ponad 50": 15, "21 do 50": 11, "1 do 20": 6, "0": 0 } as Record<string, number>)[a.clients] ?? 0;
  s += ({ "Jak najszybciej": 15, "W ciągu 1 do 3 miesięcy": 11, "W ciągu 3 do 6 miesięcy": 6, "Na razie rozeznanie": 2 } as Record<string, number>)[a.timeline] ?? 0;
  return s;
}

function tier(s: number) {
  if (s >= 65) return { label: "Priorytetowa kwalifikacja", text: "Twój profil pasuje do szkoleń zaawansowanych Dubai Academy. Wyślij zgłoszenie, a odezwiemy się w pierwszej kolejności z terminami i programem." };
  if (s >= 38) return { label: "Dobry kandydat", text: "Masz solidną bazę. Po wysłaniu zgłoszenia dobierzemy temat i poziom szkolenia do Twojego doświadczenia." };
  return { label: "Ścieżka podstawowa", text: "Najlepszy start to szkoła medycyny estetycznej lub szkolenie podstawowe. Wyślij zgłoszenie, a pokażemy Ci bezpieczną kolejność nauki." };
}

function Option({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left font-semibold transition ${
        selected ? "border-burgundy bg-burgundy text-white" : "border-espresso/12 bg-white hover:border-burgundy/50"
      }`}
    >
      <span>{children}</span>
      {selected && <Check className="size-5 shrink-0" />}
    </button>
  );
}

export default function TrainingFunnel() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(initial);
  const [done, setDone] = useState(false);
  const set = (patch: Partial<Answers>) => setA((prev) => ({ ...prev, ...patch }));
  const points = useMemo(() => score(a), [a]);
  const result = tier(points);

  const valid = [
    a.profession !== "",
    a.experience !== "",
    a.topic !== "",
    a.practice !== "" && a.clients !== "",
    a.timeline !== "" && a.financing !== "",
    a.name.trim().length >= 2 && a.phone.replace(/\D/g, "").length >= 9 && /.+@.+\..+/.test(a.email) && a.consent,
  ][step];

  const summary = [
    "Zgłoszenie szkoleniowe Dubai Academy",
    `Kwalifikacja: ${result.label} (${points}/100)`,
    `Imię i nazwisko: ${a.name}`,
    `Telefon: ${a.phone}`,
    `E-mail: ${a.email}`,
    a.instagram ? `Instagram: ${a.instagram}` : "",
    `Zawód: ${a.profession}`,
    `Doświadczenie: ${a.experience}`,
    `Temat szkolenia: ${a.topic}`,
    `Praktyka: ${a.practice}`,
    `Klientki miesięcznie: ${a.clients}`,
    `Termin: ${a.timeline}`,
    `Dofinansowanie: ${a.financing}`,
  ].filter(Boolean).join("\n");

  const sentRef = useRef(false);
  useEffect(() => {
    if (!done || sentRef.current) return;
    sentRef.current = true;
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "training", score: points, tier: result.label,
        name: a.name, phone: a.phone, email: a.email, instagram: a.instagram,
        profession: a.profession, experience: a.experience, topic: a.topic,
        practice: a.practice, clients: a.clients, timeline: a.timeline, financing: a.financing,
        source: "training funnel",
      }),
    }).catch(() => {});
    window.dispatchEvent(new CustomEvent("dbc-track", { detail: { event: "training_lead", score: points } }));
  }, [done, points, result.label, a]);

  const waLink = `https://wa.me/48504590551?text=${encodeURIComponent(summary)}`;

  if (done) {
    return (
      <div className="rounded-[32px] bg-white p-6 text-center text-espresso shadow-xl shadow-espresso/10 sm:p-10">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-burgundy text-white"><BadgeCheck className="size-8" /></span>
        <h3 className="font-display mt-5 text-3xl sm:text-4xl">{result.label}</h3>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-espresso/72">{result.text}</p>
        <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-burgundy">Wynik kwalifikacji: {points}/100</p>
        <div className="mx-auto mt-6 max-w-xl rounded-3xl bg-cream p-5 text-left text-[15px] leading-relaxed whitespace-pre-line">{summary}</div>
        <p className="mt-5 text-sm text-espresso/72">Ostatni krok: wyślij zgłoszenie do Dubai Academy. Dane trafią bezpośrednio do gabinetu.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-4 font-bold text-white transition hover:bg-espresso">
            <MessageCircle className="size-5" /> Wyślij przez WhatsApp
          </a>
          <button onClick={() => navigator.clipboard?.writeText(summary)} className="rounded-full border border-espresso/20 px-7 py-4 font-bold transition hover:bg-sand">Kopiuj zgłoszenie</button>
        </div>
        <button onClick={() => { setA(initial); setStep(0); setDone(false); }} className="mt-6 text-sm font-semibold text-espresso/68 underline">
          Wypełnij od nowa
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[32px] bg-white p-6 text-espresso shadow-xl shadow-espresso/10 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="type-eyebrow text-burgundy">Krok {step + 1} z {STEPS.length}: {STEPS[step]}</p>
        <p className="text-sm font-semibold text-espresso/50">{Math.round(((step + 1) / STEPS.length) * 100)}%</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
        <div className="h-full rounded-full bg-burgundy transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="mt-7">
        {step === 0 && (
          <>
            <h3 className="font-display type-h3">Kim jesteś zawodowo?</h3>
            <p className="mt-2 text-espresso/72">Od tego zależy, które szkolenia możesz wykonać zgodnie z przepisami.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Lekarz", "Pielęgniarka / położna", "Kosmetolog", "Kosmetyczka", "Studentka / student", "Inny zawód, zaczynam od zera"].map((o) => (
                <Option key={o} selected={a.profession === o} onClick={() => set({ profession: o })}>{o}</Option>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <h3 className="font-display type-h3">Jak długo pracujesz z klientkami?</h3>
            <p className="mt-2 text-espresso/72">Dobierzemy poziom: podstawowy, zaawansowany albo masterclass.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Brak doświadczenia", "Do 1 roku", "1 do 3 lat", "3 do 5 lat", "Ponad 5 lat"].map((o) => (
                <Option key={o} selected={a.experience === o} onClick={() => set({ experience: o })}>{o}</Option>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="font-display type-h3">Który temat Cię interesuje?</h3>
            <p className="mt-2 text-espresso/72">Wybierz jeden główny temat. Resztę ustalimy na rozmowie kwalifikacyjnej.</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {trainingTopics.map((o) => (
                <button
                  key={o} type="button" onClick={() => set({ topic: o })} aria-pressed={a.topic === o}
                  className={`rounded-full border px-5 py-3 font-semibold transition ${a.topic === o ? "border-burgundy bg-burgundy text-white" : "border-espresso/12 bg-white hover:border-burgundy/50"}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <h3 className="font-display type-h3">Jak wygląda Twoja praktyka?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Własny gabinet", "Pracuję w gabinecie", "Pracuję mobilnie", "Jeszcze nie pracuję z klientkami"].map((o) => (
                <Option key={o} selected={a.practice === o} onClick={() => set({ practice: o })}>{o}</Option>
              ))}
            </div>
            <p className="mt-6 font-bold">Ile klientek przyjmujesz miesięcznie?</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["0", "1 do 20", "21 do 50", "Ponad 50"].map((o) => (
                <Option key={o} selected={a.clients === o} onClick={() => set({ clients: o })}>{o}</Option>
              ))}
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <h3 className="font-display type-h3">Kiedy chcesz zacząć?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Jak najszybciej", "W ciągu 1 do 3 miesięcy", "W ciągu 3 do 6 miesięcy", "Na razie rozeznanie"].map((o) => (
                <Option key={o} selected={a.timeline === o} onClick={() => set({ timeline: o })}>{o}</Option>
              ))}
            </div>
            <p className="mt-6 font-bold">Czy interesuje Cię dofinansowanie dla firm?</p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {["Tak", "Nie", "Nie wiem"].map((o) => (
                <Option key={o} selected={a.financing === o} onClick={() => set({ financing: o })}>{o}</Option>
              ))}
            </div>
          </>
        )}
        {step === 5 && (
          <>
            <h3 className="font-display type-h3">Gdzie mamy wysłać szczegóły?</h3>
            <p className="mt-2 text-espresso/72">Program, terminy, cena i informacje o dofinansowaniu trafią do Ciebie po kwalifikacji.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {([
                ["name", "Imię i nazwisko *", "text", "Anna Kowalska"],
                ["phone", "Telefon *", "tel", "+48 600 000 000"],
                ["email", "E-mail *", "email", "anna@gabinet.pl"],
                ["instagram", "Instagram gabinetu", "text", "@twoj_gabinet"],
              ] as const).map(([key, label, type, ph]) => (
                <label key={key} className="block">
                  <span className="text-sm font-bold">{label}</span>
                  <input
                    type={type} value={a[key]} placeholder={ph}
                    onChange={(e) => set({ [key]: e.target.value } as Partial<Answers>)}
                    className="mt-1.5 w-full rounded-2xl border border-espresso/12 bg-cream/60 px-5 py-3.5 font-semibold outline-none transition focus:border-burgundy"
                  />
                </label>
              ))}
            </div>
            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-espresso/70">
              <input type="checkbox" checked={a.consent} onChange={(e) => set({ consent: e.target.checked })} className="mt-1 size-5 accent-[#5c1f24]" />
              Wyrażam zgodę na kontakt Dubai Academy w sprawie szkoleń oraz przetwarzanie moich danych w celu obsługi zgłoszenia. *
            </label>
          </>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button" disabled={step === 0} onClick={() => setStep(step - 1)}
          className="inline-flex items-center gap-2 rounded-full border border-espresso/15 px-6 py-3.5 font-bold transition enabled:hover:bg-sand disabled:opacity-35"
        >
          <ArrowLeft className="size-4" /> Wstecz
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button" disabled={!valid} onClick={() => setStep(step + 1)}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-3.5 font-bold text-ivory transition enabled:hover:bg-burgundy disabled:opacity-35"
          >
            Dalej <ArrowRight className="size-4" />
          </button>
        ) : (
          <button
            type="button" disabled={!valid} onClick={() => setDone(true)}
            className="inline-flex items-center gap-2 rounded-full bg-burgundy px-8 py-3.5 font-bold text-white transition enabled:hover:bg-espresso disabled:opacity-35"
          >
            <BadgeCheck className="size-4" /> Sprawdź kwalifikację
          </button>
        )}
      </div>
    </div>
  );
}
