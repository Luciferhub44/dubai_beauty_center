import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/chrome";
import Analytics from "@/components/analytics";

// One family, two cuts: display headings use the large optical size with
// SOFT 40 / WONK 1, body text uses the small optical size with SOFT 100 /
// WONK 0. Axis settings live in globals.css.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dubai-beauty-center.vercel.app"),
  title: {
    default: "Dubai Beauty Center | Medycyna estetyczna Poznań, Ewelina Rybarczyk",
    template: "%s | Dubai Beauty Center",
  },
  description:
    "Wolumetria, modelowanie ust, BTX, lifting i szkolenia Dubai Academy. Mistrzyni Polski i świata, międzynarodowe jury. Owińska koło Poznania, Wągrowiec, Miami. Umów wizytę w Booksy.",
  alternates: {
    canonical: "/",
    languages: { "pl-PL": "/", "en-US": "/en", "x-default": "/" },
  },
  openGraph: {
    title: "Dubai Beauty Center, medycyna estetyczna klasy mistrzowskiej",
    description:
      "Face balancing, usta, BTX i lifting w wykonaniu mistrzyni Polski i świata. Poznań · Wągrowiec · Miami.",
    images: ["https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg"],
    locale: "pl_PL",
    type: "website",
  },
};

const clinic = (name: string, street: string, city: string, zip: string, rating: string, reviews: string) => ({
  "@type": "HealthAndBeautyBusiness",
  name,
  telephone: "+48504590551",
  priceRange: "120-5500 PLN",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  address: { "@type": "PostalAddress", streetAddress: street, addressLocality: city, postalCode: zip, addressCountry: "PL" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: rating, reviewCount: reviews },
  sameAs: ["https://www.instagram.com/dubai_beauty_center/"],
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    clinic("Dubai Beauty Center Owińska", "ul. Stawowa 1", "Owińska", "62-004", "4.9", "68"),
    clinic("Dubai Beauty Wągrowiec", "ul. Poznańska 4", "Wągrowiec", "62-100", "5.0", "105"),
    {
      "@type": "FAQPage",
      mainEntity: [
        ["Jak umówić wizytę?", "Najszybciej przez Booksy: wybierasz zabieg, termin i potwierdzasz wizytę online. Możesz też zadzwonić: 504 590 551."],
        ["Ile kosztuje konsultacja?", "Konsultacja bez zabiegu kosztuje 120 zł i trwa 30 minut. Wychodzisz z planem, ceną i terminem."],
        ["Gdzie znajdują się gabinety?", "Owińska ul. Stawowa 1 koło Poznania oraz Wągrowiec ul. Poznańska 4. Godziny pracy 9:00-19:00."],
        ["Czy Dubai Academy oferuje dofinansowanie?", "Tak, możliwe jest dofinansowanie szkoleń dla firm. Szczegóły ustalamy po kwalifikacji w formularzu szkoleniowym."],
      ].map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Analytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
