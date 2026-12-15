import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, CalendarCheck, MapPin, Star, Trophy } from "lucide-react";
import { ArrowLink, Eyebrow, GhostLink, ServiceCard } from "@/components/cards";
import TreatmentQuiz from "@/components/treatment-quiz";
import Reviews from "@/components/reviews";
import Reveal from "@/components/reveal";
import HeroFlip from "@/components/hero-flip";
import { BOOKSY, INSTAGRAM, awards, faqs, results, treatments, trainingTopics } from "@/lib/data";

const marquee = [
  "Wolumetria Full Face",
  "Modelowanie ust",
  "BTX bez schematu",
  "Face balancing",
  "Stymulatory",
  "Lifting bez skalpela",
  "Dubai Academy",
  "Poznań · Wągrowiec · Miami",
];

export default function Home() {
  const featured = treatments.slice(0, 6);
  return (
    <>
      {/* HERO, editorial split */}
      <section className="relative overflow-hidden">
        <div className="aurora" aria-hidden />
        <div className="dot-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7 rise">
            <div className="flex flex-wrap gap-2">
              {["Mistrzyni Polski i Świata", "Międzynarodowe jury", "Dubai Academy"].map((t) => (
                <span key={t} className="rounded-full border border-espresso/15 bg-cream px-4 py-2 text-xs font-bold">{t}</span>
              ))}
            </div>
            <h1 className="font-display type-hero mt-7">
              Piękno klasy
              <span className="block italic text-burgundy">mistrzowskiej.</span>
            </h1>
            <p className="type-lead mt-6 max-w-xl text-espresso/75">
              Wolumetria, usta i lifting w wykonaniu Eweliny Rybarczyk, specjalistki face balancing,
              która szkoli zabiegowców i zasiada w jury międzynarodowych mistrzostw.
            </p>
            <p className="mt-5 font-display text-xl text-espresso/85 sm:text-2xl">
              Specjalizacja: <span className="italic text-burgundy"><HeroFlip /></span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-primary">
                <CalendarCheck className="size-5" /> Umów wizytę
              </a>
              <GhostLink href="/efekty">Zobacz efekty</GhostLink>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-espresso/12 border-y border-espresso/12 py-5">
              {[
                ["4.9 ★", "Booksy Owińska"],
                ["5.0 ★", "Booksy Wągrowiec"],
                ["1. miejsce", "Mistrzostwa Świata 2024"],
              ].map(([big, small]) => (
                <div key={small} className="px-4 first:pl-0">
                  <p className="font-display type-h3">{big}</p>
                  <p className="mt-1 text-sm text-espresso/68">{small}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="flex -space-x-2.5" aria-hidden>
                {["A", "N", "P", "J", "K"].map((initial, idx) => (
                  <span key={idx} className={`grid size-10 place-items-center rounded-full font-display text-sm ring-2 ring-ivory ${idx % 2 ? "bg-burgundy text-ivory" : "bg-sand text-espresso"}`}>{initial}</span>
                ))}
              </span>
              <span className="text-sm font-semibold text-espresso/75">
                <span className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, s) => (<Star key={s} className="size-4 fill-gold text-gold" />))}
                </span>
                173 zweryfikowane opinie w Booksy
              </span>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-espresso/70">
              <MapPin className="size-4 text-burgundy" /> Owińska koło Poznania · Wągrowiec · Miami · 9:00–19:00
            </p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="border-beam relative overflow-hidden rounded-[36px] shadow-2xl shadow-espresso/25">
              <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk, właścicielka Dubai Beauty Center" width={900} height={1150} priority sizes="(max-width:1024px) 100vw, 42vw" className="aspect-[4/5] w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-6 text-ivory">
                <p className="type-eyebrow text-goldlight">Założycielka</p>
                <p className="font-display type-h3 mt-1">Ewelina Rybarczyk</p>
                <p className="text-sm text-ivory/85">Kosmetolog · trener · CEO 3 gabinetów</p>
              </div>
            </div>
            <Link href="/o-nas" className="floaty lift absolute -left-3 bottom-24 flex max-w-[240px] items-center gap-3 rounded-3xl bg-burgundy p-4 text-ivory shadow-2xl sm:-left-8">
              <Trophy className="size-8 shrink-0 text-goldlight" />
              <span>
                <span className="block font-display text-lg leading-tight">Mistrzyni świata</span>
                <span className="text-sm text-ivory/80">Wolumetria, Warszawa 2024</span>
              </span>
            </Link>
            <div className="floaty-slow absolute -right-2 top-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 font-bold shadow-xl backdrop-blur sm:-right-4">
              <Star className="size-4 fill-gold text-gold" /> 4.9 · 68 opinii
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mt-5 overflow-hidden border-y border-espresso/10 bg-cream py-3">
        <div className="flex w-max animate-marquee gap-0">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {marquee.map((m) => (
                <span key={`${dup}-${m}`} className="flex items-center gap-6 px-6 font-display text-xl whitespace-nowrap">
                  {m} <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CONCERNS BENTO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Od czego zaczynamy</Eyebrow>
            <h2 className="font-display type-h2 mt-4 max-w-2xl">
              Nie jeden zabieg. <span className="italic text-burgundy">Cała twarz.</span>
            </h2>
          </div>
          <p className="max-w-md text-espresso/70 leading-relaxed">
            Najlepsze efekty powstają, gdy patrzymy na proporcje, jakość skóry i mimikę jednocześnie.
            Wybierz obszar, który najbardziej Ci przeszkadza.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[190px]">
          {[
            { title: "Usta", sub: "Modelowanie na płasko · od 950 zł", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/939c1eb945e64bae9c3e69a2d06b99d1.jpeg", href: "/zabiegi/modelowanie-ust", span: "sm:col-span-2 sm:row-span-2 lg:col-span-2" },
            { title: "Owal i żuchwa", sub: "Wolumetria · Efekt Jolie", img: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/7da53c1fce374ff4bcb3da3cc5f4030c.jpeg", href: "/zabiegi/efekt-jolie", span: "sm:col-span-2 lg:col-span-2" },
            { title: "Zmarszczki mimiczne", sub: "BTX Full Face · 1 500 zł", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg", href: "/zabiegi/btx-full-face", span: "" },
            { title: "Jakość skóry", sub: "Stymulatory · egzosomy · laser", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/9d6581a769fd498eb89c4ccff1aa9ed1.jpeg", href: "/zabiegi/egzosomy", span: "" },
          ].map((c) => (
            <Link key={c.title} href={c.href} className={`bento-shine group relative overflow-hidden rounded-[28px] ${c.span}`}>
              <Image src={c.img} alt={c.title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-espresso transition group-hover:bg-goldlight">
                <ArrowUpRight className="size-5" />
              </span>
              <span className="absolute bottom-0 p-6 text-ivory">
                <span className="font-display type-h3 block">{c.title}</span>
                <span className="text-sm text-ivory/80">{c.sub}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section className="bg-cream border-y border-espresso/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Najczęściej wybierane</Eyebrow>
              <h2 className="font-display type-h2 mt-4">Zabiegi, które<br />robią różnicę</h2>
            </div>
            <ArrowLink href="/zabiegi">Wszystkie zabiegi i ceny</ArrowLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((t) => (
              <ServiceCard key={t.slug} t={t} />
            ))}
          </div>
          <p className="mt-6 text-sm text-espresso/70">
            Ceny z cennika Booksy gabinetu w Owińskiej. Dodaj zabiegi do planu wizyty przyciskiem +, a policzymy orientacyjny koszt.
          </p>
        </div>
      </section>

      {/* RESULTS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <Eyebrow>Efekty</Eyebrow>
            <h2 className="font-display type-h2 mt-4">Przed i po.<br /><span className="italic text-burgundy">Bez filtrów.</span></h2>
            <p className="mt-5 text-espresso/70 leading-relaxed">
              Prawdziwe prace wykonane w naszych gabinetach. Efekty są indywidualne,
              dlatego każdy plan zaczyna się od konsultacji, a nie od zdjęcia z internetu.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowLink href="/efekty">Galeria efektów</ArrowLink>
              <GhostLink href={INSTAGRAM}>Instagram</GhostLink>
            </div>
          </div>
          <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
            {results.slice(0, 4).map((r) => (
              <article key={r.title} className="group overflow-hidden rounded-[28px] bg-white shadow-lg shadow-espresso/5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={r.image} alt={`${r.title}, efekt zabiegu`} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-espresso/70 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">Przed / Po</span>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-burgundy">{r.area}</p>
                  <h3 className="font-display type-h3 mt-1">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/70">{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER + AWARDS */}
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
              <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 sm:right-auto rounded-3xl bg-ivory p-5 text-espresso shadow-2xl flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-burgundy text-goldlight"><Award className="size-6" /></span>
              <div>
                <p className="font-display text-xl leading-none">Dubai Academy</p>
                <p className="text-sm text-espresso/72 mt-1">Szkoła medycyny estetycznej w Poznaniu</p>
              </div>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <Eyebrow light>O właścicielce</Eyebrow>
            <h2 className="font-display type-h2 mt-4">
              Uczy innych tego, <span className="italic text-goldlight">co sama wygrywa.</span>
            </h2>
            <p className="mt-6 type-lead text-ivory/80">
              Ewelina Rybarczyk to kosmetolog, finalistka i medalistka mistrzostw Polski oraz świata,
              specjalistka wolumetrii twarzy, trenerka i założycielka Dubai Academy. Zasiada w jury
              międzynarodowych mistrzostw, prowadzi gabinety w Polsce i pracuje w Miami.
            </p>
            <ul className="mt-8 divide-y divide-white/10">
              {awards.map((a) => (
                <li key={a.title} className="flex gap-5 py-4">
                  <span className="font-display text-goldlight text-xl w-28 shrink-0">{a.place}</span>
                  <span>
                    <span className="block font-semibold">{a.title}</span>
                    <span className="text-sm text-ivory/60">{a.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-display text-xl text-espresso/85 sm:text-2xl">
              Specjalizacja: <span className="italic text-burgundy"><HeroFlip /></span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href="/o-nas" light>Poznaj Ewelinę</ArrowLink>
              <GhostLink href="/szkolenia" light>Szkolenia dla zabiegowców</GhostLink>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="overflow-hidden rounded-[32px] bg-sand/70 grid lg:grid-cols-2">
          <div className="p-6 sm:p-10">
            <Eyebrow>Dubai Academy · Szkolenia</Eyebrow>
            <h2 className="font-display type-h2 mt-4">
              Jednodniowe warsztaty nie zrobią z Ciebie zabiegowca.
            </h2>
            <p className="mt-5 text-espresso/75 leading-relaxed">
              Dlatego Dubai Academy uczy kompleksowo: technik, anatomii, powikłań, przepisów i biznesu gabinetu.
              Możliwe dofinansowanie dla firm.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {trainingTopics.slice(0, 8).map((t) => (
                <span key={t} className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold">{t}</span>
              ))}
            </div>
            <div className="mt-8"><ArrowLink href="/szkolenia">Zobacz ofertę szkoleń</ArrowLink></div>
          </div>
          <div className="relative min-h-[300px]">
            <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/logo/78b535359c0e4a88bb6bfcc1dcebf4-dubai-beauty-center-logo-ed1ca717665a485db839d654c3eb61-booksy.jpeg" alt="Dubai Beauty Center" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      <Reviews limit={12} />

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display type-h2 mt-4">Pytania, które słyszymy najczęściej</h2>
          <p className="mt-5 text-espresso/70 leading-relaxed">Nie znalazłaś odpowiedzi? Zadzwoń albo napisz na Instagramie, odpowiadamy konkretnie, bez sprzedażowego ciśnienia.</p>
        </div>
        <div className="lg:col-span-7 divide-y divide-espresso/10 border-y border-espresso/10">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl sm:text-2xl">
                <span><span className="text-gold mr-3">{String(i + 1).padStart(2, "0")}</span>{f.q}</span>
                <span className="text-2xl text-burgundy transition group-open:rotate-45">+</span>
              </summary>
              <p className="faq-body mt-3 leading-relaxed text-espresso/72 pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
            {/* TREATMENT FINDER QUIZ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <Reveal>
          <div className="grid gap-8 rounded-[36px] bg-espresso p-6 text-ivory sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow light>Nie wiesz, od czego zacząć?</Eyebrow>
              <h2 className="font-display type-h2 mt-4">Dobierz zabieg w 4 pytaniach</h2>
              <p className="mt-4 leading-relaxed text-ivory/80">
                Odpowiedz na krótkie pytania o efekt, regenerację i budżet. Pokażemy zabieg,
                który najlepiej pasuje do Twojej twarzy, zanim umówisz konsultację.
              </p>
            </div>
            <div className="lg:col-span-7">
              <TreatmentQuiz />
            </div>
          </div>
        </Reveal>
      </section>

<section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="relative overflow-hidden rounded-[36px] bg-burgundy text-ivory">
          <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/logo/78b535359c0e4a88bb6bfcc1dcebf4-dubai-beauty-center-logo-ed1ca717665a485db839d654c3eb61-booksy.jpeg" alt="" fill sizes="100vw" className="object-cover object-[82%_18%] opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy via-burgundy/85 to-transparent" />
          <div className="relative p-6 sm:p-10 max-w-2xl">
            <Eyebrow light>Zacznij od konsultacji</Eyebrow>
            <h2 className="font-display type-h2 mt-4">Twoja twarz. Plan mistrzyni.</h2>
            <p className="mt-5 text-lg text-ivory/85 leading-relaxed">
              Konsultacja 120 zł, 30 minut. Wychodzisz z planem, ceną i terminem, albo z uczciwą informacją, że zabieg nie jest Ci potrzebny.
            </p>
            <p className="mt-5 font-display text-xl text-espresso/85 sm:text-2xl">
              Specjalizacja: <span className="italic text-burgundy"><HeroFlip /></span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={BOOKSY} target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-4 font-bold text-espresso hover:bg-goldlight transition">Umów wizytę w Booksy</a>
              <GhostLink href="/cennik" light>Zobacz cennik</GhostLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
