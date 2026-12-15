import Image from "next/image";
import { CalendarCheck, Clock, MapPin, Phone, Star } from "lucide-react";
import { Eyebrow, ServiceCard } from "@/components/cards";
import { BOOKSY, PHONE, PHONE_HREF, treatments } from "@/lib/data";

export const metadata = {
  title: "Medycyna estetyczna Poznań, Owińska",
  description: "Dubai Beauty Center w Owińskiej koło Poznania: wolumetria, modelowanie ust, BTX i lifting u mistrzyni Polski i świata Eweliny Rybarczyk. Ul. Stawowa 1, 9:00-19:00, rezerwacja Booksy.",
  alternates: { canonical: "/poznan" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Medycyna estetyczna · Poznań</Eyebrow>
      <h1 className="font-display type-h1 mt-4 max-w-4xl">
        Medycyna estetyczna w Poznaniu, <span className="italic text-burgundy">klasa mistrzowska.</span>
      </h1>
      <p className="type-lead mt-6 max-w-3xl text-espresso/75">Gabinet Dubai Beauty Center w Owińskiej, kilka minut od Poznania, prowadzi Ewelina Rybarczyk: mistrzyni Polski i świata w wolumetrii, międzynarodowe jury i trenerka Dubai Academy. Face balancing, usta na płasko, BTX bez schematu i lifting bez skalpela.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-[32px]">
          <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg" alt="Dubai Beauty Center Owińska" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="rounded-[32px] bg-cream p-7 sm:p-9">
          <h2 className="font-display type-h3">Dubai Beauty Center Owińska</h2>
          <ul className="mt-5 space-y-3.5 text-espresso/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-burgundy" /> ul. Stawowa 1, 62-004 Owińska koło Poznania</li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-burgundy" /> Godziny pracy: 9:00–19:00, terminy w Booksy</li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-burgundy" /> <a href={PHONE_HREF} className="font-bold">{PHONE}</a></li>
            <li className="flex gap-3"><Star className="mt-0.5 size-5 shrink-0 fill-gold text-gold" /> 4.9 · 68 opinii w Booksy</li>
          </ul>
          <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-primary mt-7">
            <CalendarCheck className="size-5" /> Umów wizytę w Booksy
          </a>
          <p className="mt-5 leading-relaxed text-espresso/72">Dojazd z Poznania zajmuje około 15 minut. Na miejscu konsultacja z analizą skóry 3D i plan zabiegowy dobrany do proporcji twarzy.</p>
        </div>
      </div>
      <section className="mt-12">
        <Eyebrow>Najczęściej wybierane</Eyebrow>
        <h2 className="font-display type-h2 mt-3">Zabiegi w gabinecie Owińska</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {treatments.slice(0, 6).map((t) => (
            <ServiceCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
