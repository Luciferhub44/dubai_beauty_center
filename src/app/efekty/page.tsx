import { ShieldCheck } from "lucide-react";
import { ArrowLink, Eyebrow, GhostLink } from "@/components/cards";
import { BOOKSY, INSTAGRAM } from "@/lib/data";
import ResultsGallery from "@/components/results-gallery";
import Reviews from "@/components/reviews";

export const metadata = { title: "Efekty przed i po", description: "Prawdziwe efekty zabiegów Dubai Beauty Center: wolumetria, usta, kontur żuchwy i regeneracja skóry." };

export default function Efekty() {
  return (
    <>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Efekty</Eyebrow>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display type-h1">
          Przed i po.<br /><span className="italic text-burgundy">Prawdziwa praca.</span>
        </h1>
        <p className="max-w-md text-espresso/70 leading-relaxed">
          Zdjęcia prac wykonanych w Dubai Beauty Center, w tym efekty wygojone, nie tylko tuż po zabiegu.
        </p>
      </div>

      <ResultsGallery />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <div className="rounded-[28px] bg-cream p-7">
          <ShieldCheck className="size-8 text-burgundy" />
          <h2 className="font-display type-h3 mt-4">Efekty wygojone, nie tylko „po”</h2>
          <p className="mt-2 text-espresso/70 leading-relaxed">Na Instagramie pokazujemy też etapy gojenia. To uczciwszy obraz niż zdjęcie zrobione minutę po zabiegu.</p>
        </div>
        <div className="rounded-[28px] bg-cream p-7">
          <p className="font-display text-5xl">4.9★</p>
          <p className="mt-2 text-espresso/70 leading-relaxed">Ocena gabinetu w Owińskiej w Booksy, 68 opinii. Wągrowiec: 5.0★, ponad 100 opinii.</p>
        </div>
        <div className="rounded-[28px] bg-burgundy p-7 text-ivory">
          <h2 className="font-display type-h3">Chcesz taki plan dla siebie?</h2>
          <p className="mt-2 text-ivory/80 leading-relaxed">Zacznij od konsultacji. Dobierzemy zabiegi do Twojej twarzy, nie do cudzego zdjęcia.</p>
          <a href={BOOKSY} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-white px-6 py-3.5 font-bold text-espresso">Umów konsultację</a>
        </div>
      </div>

      </div>
      <Reviews limit={12} /><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="mt-2 text-sm text-espresso/68">
        Efekty zabiegów są indywidualne i zależą m.in. od anatomii, jakości skóry oraz pielęgnacji po zabiegu.
        Więcej prac: <a className="font-bold text-burgundy underline" href={INSTAGRAM} target="_blank" rel="noreferrer">@dubai_beauty_center</a>
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ArrowLink href="/zabiegi">Zobacz zabiegi i ceny</ArrowLink>
        <GhostLink href={INSTAGRAM}>Efekty na Instagramie</GhostLink>
      </div>
    </div>
    </>
  );
}
