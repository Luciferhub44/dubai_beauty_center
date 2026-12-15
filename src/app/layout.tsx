import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/chrome";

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
  openGraph: {
    title: "Dubai Beauty Center, medycyna estetyczna klasy mistrzowskiej",
    description:
      "Face balancing, usta, BTX i lifting w wykonaniu mistrzyni Polski i świata. Poznań · Wągrowiec · Miami.",
    images: ["https://d375139ucebi94.cloudfront.net/region2/pl/223155/inspiration/30f49ca5cce945eeb99d0f000b8240-dubai-beauty-center-inspiration-7ba4f66a7fab4c098a5e25e89ca92d-booksy.jpeg"],
    locale: "pl_PL",
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Dubai Beauty Center",
  description: "Medycyna estetyczna i szkolenia Dubai Academy. Ewelina Rybarczyk.",
  telephone: "+48504590551",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Stawowa 1",
    addressLocality: "Owińska",
    postalCode: "62-004",
    addressCountry: "PL",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "68" },
  sameAs: ["https://www.instagram.com/dubai_beauty_center/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
