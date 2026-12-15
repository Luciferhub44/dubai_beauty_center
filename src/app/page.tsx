import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, CalendarCheck, MapPin, Sparkles, Star, Trophy } from "lucide-react";
import { ArrowLink, Eyebrow, GhostLink, ServiceCard } from "@/components/cards";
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
      {/* HERO — DermaCare bento, Dubai identity */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[32px] bg-espresso text-ivory lg:col-span-8 min-h-[620px] flex flex-col">
            <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/biz_photo/8e6eb57f1327403d88f6065292ee6f-dubai-beauty-center-biz-photo-35540fbafb0e4468842b223c05485f-booksy.jpeg" alt="Dubai Beauty Center — medycyna estetyczna" fill priority sizes="(max-width:1024px) 100vw, 66vw" className="object-cover object-[72%_center] opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/72 to-transparent" />
            <div className="relative p-7 sm:p-12 flex flex-col h-full rise">
              <div className="flex flex-wrap gap-2">
                {["Mistrzyni Polski i Świata", "Międzynarodowe jury", "Dubai Academy"].map((t) => (
                  <span key={t} className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur">{t}</span>
                ))}
              </div>
              <h1 className="font-display mt-auto max-w-2xl text-[44px] sm:text-6xl lg:text-[76px] leading-[0.98] font-medium">
                Piękno klasy
                <span className="block italic text-goldlight">mistrzowskiej.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-ivory/85">
                Wolumetria, usta i lifting w wykonaniu Eweliny Rybarczyk — specjalistki face balancing,
                która szkoli zabiegowców i zasiada w jury międzynarodowych mistrzostw.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={BOOKSY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-espresso hover:bg-goldlight transition">
                  <CalendarCheck className="size-5" /> Umów wizytę
                </a>
                <GhostLink href="/efekty" light>Zobacz efekty</GhostLink>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <span className="flex items-center gap-2"><Star className="size-4 fill-goldlight text-goldlight" /><b>4.9</b> Booksy Owińska</span>
                <span className="flex items-center gap-2"><Star className="size-4 fill-goldlight text-goldlight" /><b>5.0</b> Booksy Wągrowiec</span>
                <span className="flex items-center gap-2"><MapPin className="size-4 text-goldlight" /> Owińska · Wągrowiec · Miami</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-4">
            <div className="relative overflow-hidden rounded-[32px] min-h-[300px]">
              <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk, właścicielka Dubai Beauty Center" fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-6 text-ivory">
                <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-goldlight">Założycielka</p>
                <p className="font-display text-3xl mt-1">Ewelina Rybarczyk</p>
                <p className="text-sm text-ivory/80">Kosmetolog · trener · CEO 3 gabinetów</p>
              </div>
            </div>
            <div className="rounded-[32px] bg-burgundy p-7 text-ivory">
              <Trophy className="size-8 text-goldlight" />
              <p className="font-display text-3xl leading-tight mt-4">1. miejsce na Mistrzostwach Świata</p>
              <p className="mt-2 text-ivory/80 leading-relaxed">Wolumetria męska, Warszawa 2024. Do tego podium Mistrzostw Polski w wolumetrii i Russian Lips.</p>
              <Link href="/o-nas" className="mt-5 inline-flex items-center gap-2 font-bold text-goldlight">
                Poznaj jej historię <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mt-8 overflow-hidden border-y border-espresso/10 bg-cream py-4">
        <div className="flex w-max animate-marquee gap-0">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {marquee.map((m) => (
                <span key={`${dup}-${m}`} className="flex items-center gap-6 px-6 font-display text-xl whitespace-nowrap">
                  {m} <Sparkles className="size-4 text-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CONCERNS BENTO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Od czego zaczynamy</Eyebrow>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl leading-[1.02] max-w-2xl">
              Nie jeden zabieg. <span className="italic text-burgundy">Cała twarz.</span>
            </h2>
          </div>
          <p className="max-w-md text-espresso/70 leading-relaxed">
            Najlepsze efekty powstają, gdy patrzymy na proporcje, jakość skóry i mimikę jednocześnie.
            Wybierz obszar, który najbardziej Ci przeszkadza.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4 auto-rows-[220px]">
          {[
            { title: "Usta", sub: "Modelowanie na płasko · od 950 zł", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/939c1eb945e64bae9c3e69a2d06b99d1.jpeg", href: "/zabiegi/modelowanie-ust", span: "md:col-span-2 md:row-span-2" },
            { title: "Owal i żuchwa", sub: "Wolumetria · Efekt Jolie", img: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/service_photos/7da53c1fce374ff4bcb3da3cc5f4030c.jpeg", href: "/zabiegi/efekt-jolie", span: "md:col-span-2" },
            { title: "Zmarszczki mimiczne", sub: "BTX Full Face · 1 500 zł", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg", href: "/zabiegi/btx-full-face", span: "" },
            { title: "Jakość skóry", sub: "Stymulatory · egzosomy · laser", img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/9d6581a769fd498eb89c4ccff1aa9ed1.jpeg", href: "/zabiegi/egzosomy", span: "" },
          ].map((c) => (
            <Link key={c.title} href={c.href} className={`group relative overflow-hidden rounded-[28px] ${c.span}`}>
              <Image src={c.img} alt={c.title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-espresso transition group-hover:bg-goldlight">
                <ArrowUpRight className="size-5" />
              </span>
              <span className="absolute bottom-0 p-6 text-ivory">
                <span className="font-display block text-3xl">{c.title}</span>
                <span className="text-sm text-ivory/80">{c.sub}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section className="bg-cream border-y border-espresso/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Najczęściej wybierane</Eyebrow>
              <h2 className="font-display mt-4 text-4xl sm:text-6xl leading-[1.02]">Zabiegi, które<br />robią różnicę</h2>
            </div>
            <ArrowLink href="/zabiegi">Wszystkie zabiegi i ceny</ArrowLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((t) => (
              <ServiceCard key={t.slug} t={t} />
            ))}
          </div>
          <p className="mt-6 text-sm text-espresso/60">
            Ceny z cennika Booksy gabinetu w Owińskiej. Dodaj zabiegi do planu wizyty przyciskiem +, a policzymy orientacyjny koszt.
          </p>
        </div>
      </section>

      {/* RESULTS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <Eyebrow>Efekty</Eyebrow>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">Przed i po.<br /><span className="italic text-burgundy">Bez filtrów.</span></h2>
            <p className="mt-5 text-espresso/70 leading-relaxed">
              Prawdziwe prace z gabinetu i profilu @dubai_beauty_center. Efekty są indywidualne —
              dlatego każdy plan zaczyna się od konsultacji, a nie od zdjęcia z internetu.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowLink href="/efekty">Galeria efektów</ArrowLink>
              <GhostLink href={INSTAGRAM}>Instagram</GhostLink>
            </div>
          </div>
          <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
            {results.slice(0, 4).map((r) => (
              <a key={r.title} href={r.href} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[28px] bg-white shadow-lg shadow-espresso/5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={r.image} alt={`${r.title} — efekt zabiegu`} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-espresso/70 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">Przed / Po</span>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-gold">{r.area}</p>
                  <h3 className="font-display text-2xl mt-1">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/70">{r.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER + AWARDS */}
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
              <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 sm:right-auto rounded-3xl bg-ivory p-5 text-espresso shadow-2xl flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-burgundy text-goldlight"><Award className="size-6" /></span>
              <div>
                <p className="font-display text-xl leading-none">Dubai Academy</p>
                <p className="text-sm text-espresso/65 mt-1">Szkoła medycyny estetycznej w Poznaniu</p>
              </div>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <Eyebrow light>O właścicielce</Eyebrow>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl leading-[1.02]">
              Uczy innych tego, <span className="italic text-goldlight">co sama wygrywa.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ivory/80">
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
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href="/o-nas" light>Poznaj Ewelinę</ArrowLink>
              <GhostLink href="/szkolenia" light>Szkolenia dla zabiegowców</GhostLink>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="overflow-hidden rounded-[32px] bg-sand/70 grid lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <Eyebrow>Dubai Academy · Szkolenia</Eyebrow>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">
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
          <div className="relative min-h-[360px]">
            <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/logo/78b535359c0e4a88bb6bfcc1dcebf4-dubai-beauty-center-logo-ed1ca717665a485db839d654c3eb61-booksy.jpeg" alt="Dubai Beauty Center" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">Pytania, które słyszymy najczęściej</h2>
          <p className="mt-5 text-espresso/70 leading-relaxed">Nie znalazłaś odpowiedzi? Zadzwoń albo napisz na Instagramie — odpowiadamy konkretnie, bez sprzedażowego ciśnienia.</p>
        </div>
        <div className="lg:col-span-7 divide-y divide-espresso/10 border-y border-espresso/10">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl sm:text-2xl">
                <span><span className="text-gold mr-3">{String(i + 1).padStart(2, "0")}</span>{f.q}</span>
                <span className="text-2xl text-burgundy transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-espresso/72 pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden rounded-[36px] bg-burgundy text-ivory">
          <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/225365/biz_photo/7e8fce294f8e4403b74398b9f57ca6-dubai-beauty-wagrowiec-biz-photo-89435bebf09348ebbe82cc7c9cfa5a-booksy.jpeg" alt="" fill sizes="100vw" className="object-cover object-[70%_center] opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy via-burgundy/85 to-transparent" />
          <div className="relative p-8 sm:p-14 max-w-2xl">
            <Eyebrow light>Zacznij od konsultacji</Eyebrow>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl leading-[1.02]">Twoja twarz. Plan mistrzyni.</h2>
            <p className="mt-5 text-lg text-ivory/85 leading-relaxed">
              Konsultacja 120 zł, 30 minut. Wychodzisz z planem, ceną i terminem — albo z uczciwą informacją, że zabieg nie jest Ci potrzebny.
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
