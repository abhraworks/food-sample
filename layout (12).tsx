import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/Manrope-Variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["Avenir Next", "Segoe UI", "system-ui", "sans-serif"],
});

/**
 * Concept-only typefaces. `preload: false` keeps them off the main site's
 * network waterfall — browsers only download them on pages that use them.
 */
const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/SpaceGrotesk-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
  fallback: ["Avenir Next", "Segoe UI", "system-ui", "sans-serif"],
});

const spaceMono = localFont({
  src: [
    {
      path: "./fonts/SpaceMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/SpaceMono-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-space-mono",
  display: "swap",
  preload: false,
  fallback: ["Consolas", "Courier New", "monospace"],
});

const fraunces = localFont({
  src: [
    {
      path: "./fonts/Fraunces-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "./fonts/Fraunces-Italic-Variable.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const archivoBlack = localFont({
  src: [
    {
      path: "./fonts/ArchivoBlack-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-archivo-black",
  display: "swap",
  preload: false,
  fallback: ["Arial Black", "Impact", "Haettenschweiler", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "restaurant Lisbon",
    "bar Príncipe Real",
    "cocktail bar",
    "wood-fired kitchen",
    "late night bar Lisbon",
    "book a table Lisbon",
    "private dining",
    "birthday dinner Lisbon",
    "anniversary dinner",
    "pub and night club website",
    "hospitality website",
    "design concepts",
    site.name,
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4eee3",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  additionalType: "https://schema.org/BarOrPub",
  name: site.name,
  alternateName: "Alder House Bar & Kitchen",
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  slogan: "Come for dinner. Stay for the night.",
  foundingDate: site.founded,
  priceRange: "€€",
  servesCuisine: ["Wood-fired seasonal plates", "Modern Portuguese", "Cocktails"],
  acceptsReservations: `${site.url}/book`,
  menu: `${site.url}/menu`,
  image: `${site.url}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "14 Rua da Rosa",
    addressLocality: "Lisbon",
    addressRegion: "Príncipe Real",
    postalCode: "1200-061",
    addressCountry: site.locationCountryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.7169,
    longitude: -9.1486,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "12:00",
      closes: "00:00",
    },
    {
      // Friday & Saturday: dinner runs into the Late Room until 02:00.
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "12:00",
      closes: "02:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "23:00",
    },
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Terrace", value: true },
    { "@type": "LocationFeatureSpecification", name: "Late room", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private dining", value: true },
    { "@type": "LocationFeatureSpecification", name: "Step-free access", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={[
        instrumentSerif.variable,
        manrope.variable,
        spaceGrotesk.variable,
        spaceMono.variable,
        fraunces.variable,
        archivoBlack.variable,
      ].join(" ")}
      suppressHydrationWarning
    >
      <body id="top">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
