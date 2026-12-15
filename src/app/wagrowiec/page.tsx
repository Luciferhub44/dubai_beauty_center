import Image from "next/image";
import { CalendarCheck, Clock, MapPin, Phone, Star } from "lucide-react";
import { Eyebrow, ServiceCard } from "@/components/cards";
import { BOOKSY_WAGROWIEC, PHONE, PHONE_HREF, treatments } from "@/lib/data";

export const metadata = {
  title: "Medycyna estetyczna Wągrowiec",
  description: "Dubai Beauty Wągrowiec, ul. Poznańska 4: wolumetria, usta, BTX, stymulatory i lifting. Ocena 5.0 w Booksy, godziny 9:00-19:00, rezerwacja online.",
  alternates: { canonical: "/wagrowiec" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Eyebrow>Medycyna estetyczna · Wągrowiec</Eyebrow>
      <h1 className="font-display type-h1 mt-4 max-w-4xl">
        Dubai Beauty w Wągrowcu, <span className="italic text-burgundy">ocena 5.0.</span>
      </h1>
      <p className="type-lead mt-6 max-w-3xl text-espresso/75">Drugi gabinet Dubai Beauty Center przy ul. Poznańskiej 4 w Wągrowcu. Ta sama filozofia face balancing i standardy mistrzyni świata, bliżej klientek z Wągrowca, Chodzieży, Rogoźna i okolic.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-[32px]">
          <Image src="https://d375139ucebi94.cloudfront.net/region2/pl/223155/service_photos/900e1f4204684eedb351da6adb030669.jpeg" alt="Dubai Beauty Center Wągrowiec" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="rounded-[32px] bg-cream p-7 sm:p-9">
          <h2 className="font-display type-h3">Dubai Beauty Center Wągrowiec</h2>
          <ul className="mt-5 space-y-3.5 text-espresso/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-burgundy" /> ul. Poznańska 4, 62-100 Wągrowiec</li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-burgundy" /> Godziny pracy: 9:00–19:00, terminy w Booksy</li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-burgundy" /> <a href={PHONE_HREF} className="font-bold">{PHONE}</a></li>
            <li className="flex gap-3"><Star className="mt-0.5 size-5 shrink-0 fill-gold text-gold" /> 5.0 · ponad 100 opinii w Booksy</li>
          </ul>
          <a href={BOOKSY_WAGROWIEC} target="_blank" rel="noreferrer" className="btn btn-primary mt-7">
            <CalendarCheck className="size-5" /> Umów wizytę w Booksy
          </a>
          <p className="mt-5 leading-relaxed text-espresso/72">Pełna oferta zabiegów i cennik jak w gabinecie głównym. Termin wybierzesz online w Booksy w mniej niż minutę.</p>
        </div>
      </div>
      <section className="mt-12">
        <Eyebrow>Najczęściej wybierane</Eyebrow>
        <h2 className="font-display type-h2 mt-3">Zabiegi w gabinecie Wągrowiec</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {treatments.slice(0, 6).map((t) => (
            <ServiceCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
