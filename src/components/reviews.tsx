import { BadgeCheck, Star } from "lucide-react";
import { Eyebrow } from "./cards";
import { BOOKSY, BOOKSY_WAGROWIEC, reviews } from "@/lib/reviews";

export default function Reviews({ limit = 6 }: { limit?: number }) {
  const shown = reviews.slice(0, limit);
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Opinie z Booksy</Eyebrow>
          <h2 className="font-display type-h2 mt-4">
            Zweryfikowane opinie <span className="italic text-burgundy">klientek.</span>
          </h2>
        </div>
        <div className="flex gap-3">
          <a href={BOOKSY} target="_blank" rel="noreferrer" className="rounded-3xl bg-cream px-5 py-4 text-center ring-1 ring-espresso/8 transition hover:bg-sand/70">
            <span className="font-display type-h3 flex items-center gap-1.5"><Star className="size-5 fill-gold text-gold" />4.9</span>
            <span className="text-sm text-espresso/68">68 opinii · Owińska</span>
          </a>
          <a href={BOOKSY_WAGROWIEC} target="_blank" rel="noreferrer" className="rounded-3xl bg-cream px-5 py-4 text-center ring-1 ring-espresso/8 transition hover:bg-sand/70">
            <span className="font-display type-h3 flex items-center gap-1.5"><Star className="size-5 fill-gold text-gold" />5.0</span>
            <span className="text-sm text-espresso/68">105 opinii · Wągrowiec</span>
          </a>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((r, i) => (
          <figure key={`${r.name}-${i}`} className="lift flex flex-col rounded-[28px] bg-white p-6 shadow-lg shadow-espresso/5">
            <div className="flex items-center justify-between gap-3">
              <span className="flex gap-0.5" aria-label={`${r.stars} na 5 gwiazdek`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={`size-4 ${s < r.stars ? "fill-gold text-gold" : "text-sand"}`} />
                ))}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-sage/15 px-3 py-1 text-xs font-bold text-sage">
                <BadgeCheck className="size-3.5" /> Potwierdzony klient Booksy
              </span>
            </div>
            <blockquote className="mt-4 flex-1 leading-relaxed text-espresso/82">„{r.text}”</blockquote>
            <figcaption className="mt-5 border-t border-espresso/8 pt-4">
              <span className="font-display text-lg">{r.name}</span>
              <span className="block text-sm text-espresso/65">
                {r.service} · {r.location}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-sm text-espresso/65">
        Opinie pochodzą z profili Booksy gabinetów i są wystawiane wyłącznie po odbytej wizycie.
      </p>
    </section>
  );
}
