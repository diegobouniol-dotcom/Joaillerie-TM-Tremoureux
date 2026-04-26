import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://joaillerie-tremoureux.fr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Joaillerie TM — Atelier Trémoureux · Joaillier à Lorient",
    template: "%s · Joaillerie TM — Atelier Trémoureux",
  },
  description:
    "Atelier de joaillerie au cœur de Lorient depuis plus de 20 ans. Création sur-mesure, transformation de bijoux de famille, horlogerie. Revendeur officiel Herbelin. 10 rue des Fontaines.",
  keywords: [
    "joaillerie Lorient",
    "bijoutier Lorient",
    "bague de fiançailles Lorient",
    "alliance Lorient",
    "sur-mesure",
    "transformation bijou",
    "Herbelin Lorient",
    "horlogerie Lorient",
    "Atelier Trémoureux",
  ],
  authors: [{ name: "Joaillerie TM — Atelier Trémoureux" }],
  creator: "Joaillerie TM — Atelier Trémoureux",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Joaillerie TM — Atelier Trémoureux",
    title: "Joaillerie TM — Atelier Trémoureux · Joaillier à Lorient",
    description:
      "Création sur-mesure, transformation, horlogerie. Revendeur officiel Herbelin. 10 rue des Fontaines, Lorient.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joaillerie TM — Atelier Trémoureux",
    description:
      "Création sur-mesure, transformation, horlogerie à Lorient depuis plus de 20 ans.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "Joaillerie TM — Atelier Trémoureux",
  image: `${SITE_URL}/og.jpg`,
  url: SITE_URL,
  telephone: "+33297211602",
  priceRange: "€€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "10 Rue des Fontaines",
    addressLocality: "Lorient",
    postalCode: "56100",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.7484,
    longitude: -3.3672,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Thursday", "Friday", "Saturday"],
      opens: "14:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Wednesday",
      opens: "09:30",
      closes: "19:00",
    },
  ],
  sameAs: ["https://www.instagram.com/joaillerie_tremoureux/"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "120",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-blanc-perle text-charbon">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
