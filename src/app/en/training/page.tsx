import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Eyebrow } from "@/components/cards";
import TrainingFunnel from "@/components/training-funnel";
import { trainingTopics } from "@/lib/data";

export const metadata = {
  title: "Dubai Academy Training for Practitioners",
  description:
    "Aesthetic medicine training in Poznań, Poland by World Champion Ewelina Rybarczyk: facial volumetry, Russian Lips, BTX, stimulators, complications and clinic business. Qualification funnel for international candidates.",
  alternates: { canonical: "/en/training", languages: { "pl-PL": "/szkolenia", "en-US": "/en/training" } },
};

const TOPICS_EN = [
  "Lip modelling, flat technique",
  "Facial volumetry and face balancing",
  "BTX without a template",
  "Tissue stimulators",
  "Mesotherapy and exosomes",
  "Threads and non-surgical lifting",
  "Fat dissolving and body contouring",
  "Device treatments and cosmetology",
  "Complications and patient safety",
  "Clinic business and personal brand",
];

export default function EnglishTraining() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Dubai Academy · Poznań, Poland</Eyebrow>
      <h1 className="font-display type-h1 mt-4 max-w-4xl">
        Learn from a <span className="italic text-burgundy">World Champion.</span>
      </h1>
      <p className="type-lead mt-6 max-w-3xl text-espresso/75">
        Dubai Academy is the aesthetic medicine school of Ewelina Rybarczyk: Polish and World Champion,
        international jury member and owner of clinics in Poland and Miami. Training runs from foundation
        techniques to masterclasses, always combining theory, hands-on practice and patient safety.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOPICS_EN.map((t, i) => (
          <div key={t} className="flex items-center gap-4 rounded-3xl bg-cream p-5">
            <span className="font-display text-2xl text-gold w-10 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-bold leading-snug">{t}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-espresso/68">
        Full topic list ({trainingTopics.length} programmes) and dates are confirmed after qualification.
        Business co-financing may be available for Polish companies.
      </p>

      <section className="mt-10 overflow-hidden rounded-[36px] bg-burgundy text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-5">
            <BadgeCheck className="size-9 text-goldlight" />
            <h2 className="font-display type-h2 mt-4">Apply to Dubai Academy</h2>
            <p className="mt-4 leading-relaxed text-ivory/85">
              We qualify every candidate before enrolment. Answer six short questions and the system scores
              your profession, experience and practice, then routes you to the right level. The form is in
              Polish; write to us on WhatsApp in English if you prefer.
            </p>
            <ul className="mt-6 space-y-3 text-ivory/90">
              {["Qualification in 2 minutes", "Programme matched to your level", "Priority contact for experienced practitioners", "Training in Poznań, Poland"].map((li) => (
                <li key={li} className="flex gap-3">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-goldlight" />
                  {li}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/48504590551?text=Hello%2C%20I%20am%20interested%20in%20Dubai%20Academy%20training.%20Please%20send%20details%20and%20dates."
              target="_blank" rel="noreferrer" className="btn btn-outline-light mt-7"
            >
              WhatsApp in English
            </a>
          </div>
          <div className="p-4 sm:p-6 lg:col-span-7 lg:pl-0">
            <TrainingFunnel />
          </div>
        </div>
      </section>

      <p className="mt-8 text-espresso/70">
        Visiting as a patient instead?{" "}
        <Link href="/en" className="font-bold text-burgundy underline">See treatments in English</Link>.
      </p>
    </div>
  );
}
