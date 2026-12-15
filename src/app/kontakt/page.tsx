import Image from "next/image";
import { CalendarCheck, Clock, Camera, MapPin, Phone, Star } from "lucide-react";
import { Eyebrow } from "@/components/cards";
import { BOOKSY, BOOKSY_WAGROWIEC, INSTAGRAM, INSTAGRAM_OWNER, PHONE, PHONE_HREF } from "@/lib/data";

export const metadata = { title: "Kontakt i lokalizacje", description: "Dubai Beauty Center: Owińska ul. Stawowa 1, Wągrowiec ul. Poznańska 4, Miami. Telefon 504 590 551, rezerwacja Booksy." };

const locations = [
  {
    name: "Owińska koło Poznania",
    address: "ul. Stawowa 1, 62-004 Owińska",
    rating: "4.9 · 68 opinii w Booksy",
    hours: "Wt, śr, pt 10:00–19:00 (grafik w Booksy)",
    booksy: BOOKSY,
    maps: "https://www.google.com/maps/search/?api=1&query=Dubai+Beauty+Center+Stawowa+1+Owi%C5%84ska",
    img: "https://d375139ucebi94.cloudfront.net/region2/pl/223155/biz_photo/8e6eb57f1327403d88f6065292ee6f-dubai-beauty-center-biz-photo-35540fbafb0e4468842b223c05485f-booksy.jpeg",
    main: true,
  },
  {
    name: "Wągrowiec",
    address: "ul. Poznańska 4, 62-100 Wągrowiec",
    rating: "5.0 · ponad 100 opinii w Booksy",
    hours: "Grafik wizyt w Booksy",
    booksy: BOOKSY_WAGROWIEC,
    maps: "https://www.google.com/maps/search/?api=1&query=Dubai+Beauty+W%C4%85growiec+Pozna%C5%84ska+4",
    img: "https://d375139ucebi94.cloudfront.net/region2/pl/225365/biz_photo/7e8fce294f8e4403b74398b9f57ca6-dubai-beauty-wagrowiec-biz-photo-89435bebf09348ebbe82cc7c9cfa5a-booksy.jpeg",
    main: false,
  },
];

export default function Kontakt() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Eyebrow>Kontakt</Eyebrow>
      <h1 className="font-display mt-4 text-5xl sm:text-7xl leading-[0.98]">
        Poznań. Wągrowiec.<br /><span className="italic text-burgundy">Miami.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-espresso/72">
        Dwa gabinety w Polsce i praca w USA. Najszybsza droga do terminu to Booksy —
        wybierasz zabieg i godzinę, a my potwierdzamy wizytę.
      </p>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {locations.map((l) => (
          <article key={l.name} className="overflow-hidden rounded-[32px] bg-white shadow-lg shadow-espresso/5">
            <div className="relative aspect-[16/8]">
              <Image src={l.img} alt={`Dubai Beauty Center — ${l.name}`} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              {l.main && <span className="absolute left-4 top-4 rounded-full bg-burgundy px-4 py-2 text-xs font-bold text-white">Gabinet główny</span>}
            </div>
            <div className="p-7">
              <h2 className="font-display text-3xl">{l.name}</h2>
              <ul className="mt-4 space-y-2.5 text-espresso/75">
                <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-burgundy" /> {l.address}</li>
                <li className="flex gap-3"><Star className="size-5 shrink-0 text-gold" /> {l.rating}</li>
                <li className="flex gap-3"><Clock className="size-5 shrink-0 text-burgundy" /> {l.hours}</li>
                <li className="flex gap-3"><Phone className="size-5 shrink-0 text-burgundy" /> <a href={PHONE_HREF} className="font-bold text-espresso">{PHONE}</a></li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={l.booksy} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3.5 font-bold text-white">
                  <CalendarCheck className="size-4" /> Umów wizytę
                </a>
                <a href={l.maps} target="_blank" rel="noreferrer" className="rounded-full border border-espresso/25 px-6 py-3.5 font-bold">
                  Dojazd w Google Maps
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <a href={PHONE_HREF} className="rounded-[28px] bg-espresso p-7 text-ivory">
          <Phone className="size-7 text-goldlight" />
          <h2 className="font-display text-2xl mt-4">Zadzwoń</h2>
          <p className="mt-1 text-ivory/75">{PHONE}</p>
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="rounded-[28px] bg-cream p-7">
          <Camera className="size-7 text-burgundy" />
          <h2 className="font-display text-2xl mt-4">Instagram gabinetu</h2>
          <p className="mt-1 text-espresso/70">@dubai_beauty_center · efekty i wolne terminy</p>
        </a>
        <a href={INSTAGRAM_OWNER} target="_blank" rel="noreferrer" className="rounded-[28px] bg-cream p-7">
          <Camera className="size-7 text-burgundy" />
          <h2 className="font-display text-2xl mt-4">Ewelina prywatnie</h2>
          <p className="mt-1 text-espresso/70">@ewelina_zabiegowiec_ · szkolenia i kulisy</p>
        </a>
      </section>

      <section className="mt-10 overflow-hidden rounded-[32px] border border-espresso/10">
        <iframe
          title="Mapa — Dubai Beauty Center Owińska"
          src="https://www.google.com/maps?q=Stawowa%201%2C%2062-004%20Owi%C5%84ska&output=embed"
          className="h-[420px] w-full"
          loading="lazy"
        />
      </section>
    </div>
  );
}
