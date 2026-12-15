import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Check, Clock, Star } from "lucide-react";
import { Eyebrow, ServiceCard } from "@/components/cards";
import { BOOKSY, formatPLN, treatments } from "@/lib/data";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  return t
    ? { title: `${t.name}, ${formatPLN(t.price)}`, description: t.description }
    : {};
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) notFound();
  const related = treatments.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Link href="/zabiegi" className="text-sm font-bold text-burgundy">← Wszystkie zabiegi</Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 items-start">
        <div className="relative overflow-hidden rounded-[32px] min-h-[420px] lg:min-h-[540px] lg:sticky lg:top-32">
          <Image src={t.image} alt={t.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-espresso/20" />
          <div className="absolute top-5 left-5 flex gap-2">
            {t.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-espresso/55 px-4 py-2 text-xs font-bold text-white backdrop-blur">{tag}</span>
            ))}
          </div>
          <div className="absolute bottom-0 p-7 text-ivory">
            <p className="flex items-center gap-2 font-bold"><Star className="size-4 fill-goldlight text-goldlight" /> {t.rating} · Booksy</p>
            <p className="font-display text-4xl mt-2">{t.name}</p>
          </div>
        </div>

        <div>
          <Eyebrow>{t.category}</Eyebrow>
          <h1 className="font-display mt-4 text-5xl sm:text-6xl leading-[1.0]">{t.headline}</h1>
          <p className="mt-6 text-lg leading-relaxed text-espresso/75">{t.description}</p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-3xl bg-cream p-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-espresso/50">Cena od</p>
              <p className="font-display text-2xl sm:text-3xl mt-1">{formatPLN(t.price)}</p>
            </div>
            <div className="rounded-3xl bg-cream p-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-espresso/50">Czas</p>
              <p className="font-display text-2xl sm:text-3xl mt-1 flex items-center gap-2"><Clock className="size-5" />{t.duration}</p>
            </div>
            <div className="rounded-3xl bg-cream p-5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-espresso/50">Ocena</p>
              <p className="font-display text-2xl sm:text-3xl mt-1">★ {t.rating}</p>
            </div>
          </div>

          <h2 className="font-display text-3xl mt-10">Co daje ten zabieg</h2>
          <ul className="mt-4 space-y-3">
            {t.benefits.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-burgundy text-white"><Check className="size-3.5" /></span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-[28px] bg-sand/70 p-6">
            <h3 className="font-display text-2xl">Dla kogo?</h3>
            <p className="mt-2 leading-relaxed text-espresso/75">{t.forWhom}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={BOOKSY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-4 font-bold text-white hover:bg-espresso transition">
              <CalendarCheck className="size-5" /> Umów wizytę w Booksy
            </a>
            <Link href="/efekty" className="rounded-full border border-espresso/25 px-7 py-4 font-bold">Zobacz efekty</Link>
          </div>
          <p className="mt-4 text-sm text-espresso/60">
            Cena orientacyjna z cennika Booksy. Ostateczny zakres i koszt ustalamy po konsultacji i ocenie skóry.
            Efekty są indywidualne.
          </p>
        </div>
      </div>

      <section className="mt-12">
        <Eyebrow>Może Cię też zainteresować</Eyebrow>
        <h2 className="font-display mt-3 text-4xl sm:text-5xl">Powiązane zabiegi</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {related.map((r) => (
            <ServiceCard key={r.slug} t={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
