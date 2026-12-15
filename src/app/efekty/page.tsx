import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { ArrowLink, Eyebrow, GhostLink } from "@/components/cards";
import { BOOKSY, INSTAGRAM, results } from "@/lib/data";

export const metadata = { title: "Efekty przed i po", description: "Prawdziwe efekty zabiegów Dubai Beauty Center: wolumetria, usta, kontur żuchwy i regeneracja skóry." };

export default function Efekty() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Eyebrow>Efekty</Eyebrow>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-5xl sm:text-7xl leading-[0.98]">
          Przed i po.<br /><span className="italic text-burgundy">Prawdziwa praca.</span>
        </h1>
        <p className="max-w-md text-espresso/70 leading-relaxed">
          Zdjęcia z gabinetu i profilu @dubai_beauty_center. Kliknij kartę, aby zobaczyć więcej na Instagramie,
          gdzie regularnie publikujemy efekty wygojone.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {results.map((r, i) => (
          <a key={r.title} href={r.href} target="_blank" rel="noreferrer" className={`group overflow-hidden rounded-[28px] bg-white shadow-lg shadow-espresso/5 ${i === 0 ? "md:col-span-2 xl:col-span-2" : ""}`}>
            <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
              <Image src={r.image} alt={`${r.title} — przed i po`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-espresso/70 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">Przed / Po</span>
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-espresso">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <div className="p-6">
              <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-gold">{r.area}</p>
              <h2 className="font-display text-3xl mt-1">{r.title}</h2>
              <p className="mt-2 leading-relaxed text-espresso/70">{r.text}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <div className="rounded-[28px] bg-cream p-7">
          <ShieldCheck className="size-8 text-burgundy" />
          <h2 className="font-display text-2xl mt-4">Efekty wygojone, nie tylko „po”</h2>
          <p className="mt-2 text-espresso/70 leading-relaxed">Na Instagramie pokazujemy też etapy gojenia. To uczciwszy obraz niż zdjęcie zrobione minutę po zabiegu.</p>
        </div>
        <div className="rounded-[28px] bg-cream p-7">
          <p className="font-display text-5xl">4.9★</p>
          <p className="mt-2 text-espresso/70 leading-relaxed">Ocena gabinetu w Owińskiej w Booksy, 68 opinii. Wągrowiec: 5.0★, ponad 100 opinii.</p>
        </div>
        <div className="rounded-[28px] bg-burgundy p-7 text-ivory">
          <h2 className="font-display text-3xl">Chcesz taki plan dla siebie?</h2>
          <p className="mt-2 text-ivory/80 leading-relaxed">Zacznij od konsultacji. Dobierzemy zabiegi do Twojej twarzy, nie do cudzego zdjęcia.</p>
          <a href={BOOKSY} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-white px-6 py-3.5 font-bold text-espresso">Umów konsultację</a>
        </div>
      </div>

      <p className="mt-8 text-sm text-espresso/55">
        Efekty zabiegów są indywidualne i zależą m.in. od anatomii, jakości skóry oraz pielęgnacji po zabiegu.
        Więcej prac: <a className="font-bold text-burgundy underline" href={INSTAGRAM} target="_blank" rel="noreferrer">@dubai_beauty_center</a>
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ArrowLink href="/zabiegi">Zobacz zabiegi i ceny</ArrowLink>
        <GhostLink href={INSTAGRAM}>Efekty na Instagramie</GhostLink>
      </div>
    </div>
  );
}
