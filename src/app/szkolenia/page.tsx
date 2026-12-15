import Image from "next/image";
import { BadgeCheck, BookOpenCheck, BriefcaseBusiness, ShieldAlert, Users } from "lucide-react";
import { Eyebrow, GhostLink } from "@/components/cards";
import TrainingFunnel from "@/components/training-funnel";
import { GRADUATES_IMAGE } from "@/lib/graduates";
import { INSTAGRAM_OWNER, PHONE, PHONE_HREF, trainingTopics } from "@/lib/data";

export const metadata = { title: "Szkolenia Dubai Academy", description: "Szkoła medycyny estetycznej w Poznaniu: wolumetria, usta, BTX bez schematu, stymulatory, powikłania i biznes gabinetu." };

export default function Szkolenia() {
  const wa = `https://wa.me/48504590551?text=${encodeURIComponent("Dzień dobry, interesują mnie szkolenia Dubai Academy. Proszę o szczegóły i najbliższe terminy.")}`;
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="relative overflow-hidden rounded-[36px] bg-espresso text-ivory">
        <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk, trenerka Dubai Academy" fill priority sizes="100vw" className="object-cover object-[78%_15%] opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/72 to-espresso/10" />
        <div className="relative max-w-3xl p-6 sm:p-10">
          <Eyebrow light>Dubai Academy · Poznań</Eyebrow>
          <h1 className="font-display mt-4 text-[42px] sm:text-6xl lg:text-7xl leading-[0.98]">
            Ucz się od osoby, która <span className="italic text-goldlight">wygrywa mistrzostwa.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ivory/85">
            Szkoła medycyny estetycznej i szkolenia tematyczne prowadzone przez Ewelinę Rybarczyk:
            mistrzynię Polski i świata, międzynarodowe jury i właścicielkę gabinetów w Polsce oraz Miami.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#aplikacja" className="rounded-full bg-white px-7 py-4 font-bold text-espresso hover:bg-goldlight transition">
              Sprawdź kwalifikację
            </a>
            <GhostLink href={INSTAGRAM_OWNER} light>Zobacz na Instagramie</GhostLink>
          </div>
          <p className="mt-5 text-sm text-ivory/70">Możliwe dofinansowanie szkoleń dla firm. Zgłoszenie zajmuje 2 minuty, szczegóły i ceny ustalamy po kwalifikacji.</p>
        </div>
      </div>

      <section className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Oferta szkoleniowa</Eyebrow>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">Tematy, które budują zabiegowca</h2>
          <p className="mt-5 leading-relaxed text-espresso/72">
            Oferta z przypiętego posta Dubai Beauty Center: od technik podstawowych po masterclassy
            i szkołę medycyny estetycznej. Każdy temat łączy teorię, praktykę i bezpieczeństwo.
          </p>
          <figure className="relative mt-6 overflow-hidden rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={GRADUATES_IMAGE} alt="Absolwentki szkolenia Dubai Academy z Eweliną Rybarczyk w gabinecie Dubai Beauty Center" className="aspect-[4/5] w-full object-cover object-top sm:aspect-[16/10] lg:aspect-[4/5]" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-full bg-espresso/75 px-4 py-2 text-center text-xs font-bold text-ivory backdrop-blur">
              Absolwentki Dubai Academy po szkoleniu
            </figcaption>
          </figure>
        </div>
        <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
          {trainingTopics.map((t, i) => (
            <div key={t} className="flex items-center gap-4 rounded-3xl bg-cream p-5">
              <span className="font-display text-2xl text-gold w-10 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-bold leading-snug">{t}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: BookOpenCheck, title: "Kompleksowo, nie jednodniowo", text: "Techniki, anatomia, przepisy i przygotowanie do samodzielnej pracy w gabinecie." },
          { icon: ShieldAlert, title: "Powikłania bez tabu", text: "Pierwsza pomoc, hialuronidaza i procedury bezpieczeństwa jako osobny, obowiązkowy temat." },
          { icon: BriefcaseBusiness, title: "Biznes gabinetu", text: "Marka osobista, oferta, ceny i pozyskiwanie klientek, wiedza właścicielki 3 gabinetów." },
          { icon: Users, title: "Praktyka pod okiem mistrzyni", text: "Korekta ręki i decyzji zabiegowych przez osobę z podium mistrzostw świata." },
        ].map((c) => (
          <div key={c.title} className="rounded-[28px] bg-white p-6 shadow-lg shadow-espresso/5">
            <span className="grid size-12 place-items-center rounded-full bg-cream"><c.icon className="size-6 text-burgundy" /></span>
            <h2 className="font-display text-2xl mt-4">{c.title}</h2>
            <p className="mt-2 leading-relaxed text-espresso/70">{c.text}</p>
          </div>
        ))}
      </section>

      <section id="aplikacja" className="mt-10 scroll-mt-24 overflow-hidden rounded-[36px] bg-burgundy text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-5">
            <BadgeCheck className="size-9 text-goldlight" />
            <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">Aplikuj do Dubai Academy</h2>
            <p className="mt-4 leading-relaxed text-ivory/85">
              Nie przyjmujemy zgłoszeń w ciemno. Odpowiedz na 6 krótkich pytań, a system oceni,
              który poziom szkolenia pasuje do Twojego zawodu i doświadczenia. Dopiero potem
              wysyłasz zgłoszenie i rozmawiasz z nami o terminach.
            </p>
            <ul className="mt-6 space-y-3 text-ivory/90">
              {["Kwalifikacja w 2 minuty, bez zobowiązań", "Program i cena dobrane do Twojego poziomu", "Informacja o dofinansowaniu dla firm", "Priorytetowy kontakt dla doświadczonych zabiegowców"].map((li) => (
                <li key={li} className="flex gap-3"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-goldlight" />{li}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noreferrer" className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition hover:bg-white hover:text-espresso">WhatsApp</a>
              <a href={PHONE_HREF} className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition hover:bg-white hover:text-espresso">Zadzwoń: {PHONE}</a>
            </div>
          </div>
          <div className="p-4 sm:p-6 lg:col-span-7 lg:pl-0">
            <TrainingFunnel />
          </div>
        </div>
      </section>
    </div>
  );
}
