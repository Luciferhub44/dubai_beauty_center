import Image from "next/image";
import { Award, Globe2, GraduationCap, Trophy } from "lucide-react";
import { ArrowLink, Eyebrow, GhostLink } from "@/components/cards";
import { BOOKSY, INSTAGRAM_OWNER, awards } from "@/lib/data";
import { TROPHY_IMAGE } from "@/lib/trophy";

export const metadata = { title: "O nas, Ewelina Rybarczyk", description: "Ewelina Rybarczyk: mistrzyni Polski i świata w medycynie estetycznej, międzynarodowe jury, założycielka Dubai Academy." };

export default function ONas() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <Eyebrow>About me · O mnie</Eyebrow>
          <h1 className="font-display mt-4 text-[42px] sm:text-6xl lg:text-7xl leading-[0.98]">
            Ewelina<br /><span className="italic text-burgundy">Rybarczyk</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-espresso/78">
            Kosmetolog, wielokrotna finalistka i medalistka mistrzostw Polski oraz świata w medycynie estetycznej.
            Specjalistka wolumetrii twarzy, trenerka, założycielka szkoły Dubai Academy w Poznaniu i członkini jury
            międzynarodowych mistrzostw w Warszawie.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-espresso/78">
            Pracuje jako zabiegowiec w Polsce i w USA. Jest CEO Dubai Beauty Center w Polsce,
            Dubai Glamour w Miami oraz DoReMi. Jej znak rozpoznawczy to face balancing:
            harmonia całej twarzy, naturalny efekt i proporcje dobrane do osoby, nie do trendu.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={BOOKSY} target="_blank" rel="noreferrer" className="rounded-full bg-burgundy px-7 py-4 font-bold text-white">Umów wizytę u Eweliny</a>
            <GhostLink href={INSTAGRAM_OWNER}>@ewelina_zabiegowiec_</GhostLink>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[32px]">
            <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Ewelina Rybarczyk" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-[center_18%]" />
          </div>
          <figure className="relative aspect-square overflow-hidden rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={TROPHY_IMAGE} alt="Puchary Eweliny Rybarczyk z Mistrzostw Polski i Mistrzostw Świata 2024" className="absolute inset-0 h-full w-full object-cover" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-full bg-espresso/75 px-4 py-2 text-center text-xs font-bold text-ivory backdrop-blur">
              Mistrzostwa Polski i świata 2024
            </figcaption>
          </figure>
          <div className="relative aspect-square overflow-hidden rounded-[28px]">
            <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg" alt="Medycyna estetyczna Dubai Beauty Center" fill sizes="50vw" className="object-cover" />
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: Trophy, title: "Mistrzyni świata", text: "1. miejsce w wolumetrii męskiej na Mistrzostwach Świata, Warszawa 2024." },
          { icon: Award, title: "Podium w Polsce", text: "2. miejsce w wolumetrii i 3. w Russian Lips, kategoria Grandmaster, 2024." },
          { icon: GraduationCap, title: "Dubai Academy", text: "Własna szkoła medycyny estetycznej w Poznaniu i szkolenia dla zabiegowców." },
          { icon: Globe2, title: "Polska i USA", text: "Gabinety w Owińskiej i Wągrowcu oraz praca w Miami. Jury międzynarodowych mistrzostw." },
        ].map((c) => (
          <div key={c.title} className="rounded-[28px] bg-cream p-6">
            <span className="grid size-12 place-items-center rounded-full bg-white"><c.icon className="size-6 text-burgundy" /></span>
            <h2 className="font-display text-2xl mt-4">{c.title}</h2>
            <p className="mt-2 leading-relaxed text-espresso/70">{c.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Filozofia pracy</Eyebrow>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-[1.05]">
            Naturalny efekt to nie przypadek. <span className="italic text-burgundy">To proporcje.</span>
          </h2>
        </div>
        <div className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-espresso/75">
          <p>
            W Dubai Beauty Center nie zaczynamy od pytania „ile mililitrów?”, tylko „co zmieni harmonię tej twarzy?”.
            Dlatego konsultacja i analiza skóry poprzedzają plan, a zabiegi łączymy: wolumetrię ze stymulacją,
            BTX z regeneracją, technologie z pielęgnacją domową.
          </p>
          <p>
            Ta sama zasada obowiązuje w szkoleniach Dubai Academy. Zabiegowiec ma rozumieć anatomię,
            powikłania i biznes gabinetu, nie tylko powtarzać schemat z jednodniowego warsztatu.
          </p>
          <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
            {awards.map((a) => (
              <li key={a.title} className="flex gap-5 py-4 text-base">
                <span className="font-display text-burgundy text-xl w-28 shrink-0">{a.place}</span>
                <span><b className="block">{a.title}</b><span className="text-espresso/60">{a.detail}</span></span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <ArrowLink href="/szkolenia">Szkolenia Dubai Academy</ArrowLink>
            <GhostLink href="/efekty">Zobacz efekty pracy</GhostLink>
          </div>
        </div>
      </section>
    </div>
  );
}
