import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MapPin, Star, Trophy } from "lucide-react";
import { Eyebrow, GhostLink, ServiceCard } from "@/components/cards";
import { BOOKSY, treatments } from "@/lib/data";

export const metadata = {
  title: "Aesthetic Medicine in Poznań, Poland",
  description:
    "Dubai Beauty Center by Ewelina Rybarczyk, Polish and World Champion in aesthetic medicine. Facial volumetry, lips, BTX, lifting and Dubai Academy training. Poznań, Wągrowiec, Miami.",
  alternates: { canonical: "/en", languages: { "pl-PL": "/", "en-US": "/en" } },
};

export default function EnglishHome() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-10 sm:pb-14">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            {["Polish and World Champion", "International Jury", "Dubai Academy"].map((t) => (
              <span key={t} className="rounded-full border border-espresso/15 bg-cream px-4 py-2 text-xs font-bold">{t}</span>
            ))}
          </div>
          <h1 className="font-display type-hero mt-7">
            Championship-level
            <span className="block italic text-burgundy">aesthetic medicine.</span>
          </h1>
          <p className="type-lead mt-6 max-w-xl text-espresso/75">
            Facial volumetry, lip modelling and lifting by Ewelina Rybarczyk, face-balancing specialist,
            trainer and international championship jury member. Clinics near Poznań and in Wągrowiec, Poland,
            with practice in Miami, USA.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-primary">
              <CalendarCheck className="size-5" /> Book a visit
            </a>
            <GhostLink href="/en/training">Training for practitioners</GhostLink>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-espresso/12 border-y border-espresso/12 py-5">
            {[["4.9 ★", "Booksy Owińska"], ["5.0 ★", "Booksy Wągrowiec"], ["1st place", "World Championships 2024"]].map(([big, small]) => (
              <div key={small} className="px-4 first:pl-0">
                <p className="font-display type-h3">{big}</p>
                <p className="mt-1 text-sm text-espresso/68">{small}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-espresso/70">
            <MapPin className="size-4 text-burgundy" /> Owińska near Poznań · Wągrowiec · Miami · 9:00-19:00
          </p>
        </div>
        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-[36px] shadow-2xl shadow-espresso/25">
            <Image
              src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg"
              alt="Ewelina Rybarczyk, founder of Dubai Beauty Center"
              width={900} height={1150} priority sizes="(max-width:1024px) 100vw, 42vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 p-6 text-ivory">
              <p className="type-eyebrow text-goldlight">Founder</p>
              <p className="font-display type-h3 mt-1">Ewelina Rybarczyk</p>
              <p className="text-sm text-ivory/85">Cosmetologist · Trainer · CEO of 3 clinics</p>
            </div>
          </div>
          <div className="absolute -left-3 bottom-24 flex max-w-[240px] items-center gap-3 rounded-3xl bg-burgundy p-4 text-ivory shadow-2xl sm:-left-8">
            <Trophy className="size-8 shrink-0 text-goldlight" />
            <span>
              <span className="block font-display text-lg leading-tight">World Champion</span>
              <span className="text-sm text-ivory/80">Volumetry, Warsaw 2024</span>
            </span>
          </div>
          <div className="absolute -right-2 top-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 font-bold shadow-xl backdrop-blur sm:-right-4">
            <Star className="size-4 fill-gold text-gold" /> 4.9 · 68 reviews
          </div>
        </div>
      </div>

      <section className="mt-14">
        <Eyebrow>Signature treatments</Eyebrow>
        <h2 className="font-display type-h2 mt-4">Most booked in our clinics</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {treatments.slice(0, 6).map((t) => (
            <ServiceCard key={t.slug} t={t} />
          ))}
        </div>
        <p className="mt-6 text-espresso/70">
          Full price list in Polish with online booking:{" "}
          <Link href="/cennik" className="font-bold text-burgundy underline">see prices</Link>. International
          training candidates:{" "}
          <Link href="/en/training" className="font-bold text-burgundy underline">Dubai Academy in English</Link>.
        </p>
      </section>
    </div>
  );
}
