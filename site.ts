import type { Metadata } from "next";

export const site = {
  name: "Alder House",
  logoFirst: "Alder",
  logoSecond: "House",
  shortName: "Alder",
  tagline: "Bar, kitchen & late rooms",
  description:
    "Alder House is a neighbourhood bar and kitchen in Lisbon's Príncipe Real — seasonal plates from the wood fire, a serious drinks list, and three rooms that carry on late. Book a table, pick your seats and tell us what you're celebrating.",
  email: "hello@alderhouse.example",
  phone: "+351 210 000 000",
  phoneHref: "tel:+351210000000",
  addressLine: "14 Rua da Rosa, Príncipe Real",
  location: "Príncipe Real, Lisbon",
  locationCity: "Lisbon",
  locationCountry: "Portugal",
  locationCountryCode: "PT",
  locationLine: "Príncipe Real, Lisbon",
  coordinates: "38.7169° N, 9.1486° W",
  founded: "2016",
  copyrightYear: "2026",
  availability: "Booking now — lunch, dinner & late",
  hours: [
    { days: "Monday", time: "Closed — open for private hire" },
    { days: "Tuesday – Thursday", time: "Lunch 12:00–15:00 · Dinner from 17:30" },
    { days: "Friday – Saturday", time: "Lunch 12:00–15:00 · Dinner from 17:30 · Late room until 02:00" },
    { days: "Sunday", time: "Lunch 12:00–16:00 · Dinner 17:30–23:00" },
  ],
  kitchenNote:
    "Last kitchen orders 22:30 (23:00 Friday & Saturday). Bar stays open until close.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alderhouse.example",
} as const;

/**
 * The flagship brand system: two colours and two typefaces.
 * Alder Green is the primary; Lamplight Amber is the secondary.
 */
export const brandSystem = {
  primary: {
    name: "Alder Green",
    hex: "#1F3D31",
    role: "Primary colour",
    use: "Deep evergreen for type, dark rooms, buttons and the fixed header.",
  },
  secondary: {
    name: "Lamplight Amber",
    hex: "#D6922F",
    role: "Secondary colour",
    use: "Warm lamplight for calls to action, italic highlights, eyebrow dots and warm accents on dark rooms.",
  },
  fonts: {
    primary: {
      name: "Instrument Serif",
      role: "Primary typeface",
      use: "Display headlines, menu item names and big editorial statements.",
    },
    secondary: {
      name: "Manrope",
      role: "Secondary typeface",
      use: "Body copy, navigation, buttons, forms and the booking flow.",
    },
  },
} as const;

/**
 * Abhra Works is the real design studio behind this showcase.
 * Alder House is a fictional demo venue used to present the design directions.
 */
export const agency = {
  name: "Abhra Works",
  email: "hello@abhraworks.studio",
  role: "The studio behind this showcase",
  note: "Alder House is a fictional demo venue. This website, its booking demo and four design directions were designed and built by Abhra Works.",
} as const;

export function agencyMailto(subject: string, body?: string) {
  const parts = [`subject=${encodeURIComponent(subject)}`];
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${agency.email}?${parts.join("&")}`;
}

export const defaultAgencySubject =
  "Website design enquiry - via the Alder House demo";

export const primaryNav = [
  { label: "Menu", href: "/menu" },
  { label: "Occasions", href: "/occasions" },
  { label: "The house", href: "/house" },
  { label: "Concepts", href: "/concepts" },
  { label: "Contact", href: "/contact" },
] as const;

export const capabilityLinks = [
  {
    id: "birthdays",
    label: "Birthdays",
    blurb:
      "Candles, a cake worth sharing and a table that stays yours for the whole evening — from a quiet dinner for four to a proper party.",
  },
  {
    id: "anniversaries",
    label: "Anniversaries & proposals",
    blurb:
      "Quiet corners, a chilled glass waiting and a ring-safe place for the box. We have helped a lot of people keep a secret.",
  },
  {
    id: "business",
    label: "Business dinners",
    blurb:
      "A calm table, considered wine and food that travels well across a long conversation — with one bill at the end of the night.",
  },
  {
    id: "private-hire",
    label: "Private hire",
    blurb:
      "The Late Room, the Terrace, the whole house or a buyout until 02:00 — with menus, playlists and staffing shaped around your night.",
  },
  {
    id: "big-nights",
    label: "Big nights",
    blurb:
      "Engagements, graduations, new jobs, no reasons at all. Larger tables, a toast on arrival and the Late Room once the plates are cleared.",
  },
] as const;

/* ------------------------------ social metadata ----------------------------- */

export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} - ${site.tagline}. Come for dinner. Stay for the night.`,
};

type SocialMetadataInput = {
  title: string;
  description: string;
  path: string;
};

/**
 * Page-level Open Graph + Twitter metadata.
 * Pages that export `openGraph` replace the root layout's object, so the
 * default OG image has to be attached explicitly here.
 */
export function socialMetadata({
  title,
  description,
  path,
}: SocialMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
  const fullTitle = `${title} - ${site.name}`;

  return {
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      title: fullTitle,
      description,
      url: path,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultOgImage],
    },
  };
}

/* -------------------------- design concepts (routes) ------------------------ */

export type ConceptSlug = "editorial" | "signal" | "nocturne" | "poster";

export type LiveConceptSlug = Exclude<ConceptSlug, "editorial">;

export interface Concept {
  slug: ConceptSlug;
  index: string;
  name: string;
  mood: string;
  summary: string;
  description: string;
  bestFor: string;
  typography: string;
  palette: string[];
  traits: string[];
  /** Where the live demo lives. Concept 01 is the full multi-page site at "/". */
  href: string;
  ctaLabel: string;
  metaDescription: string;
}

export const concepts: Concept[] = [
  {
    slug: "editorial",
    index: "01",
    name: "Editorial",
    mood: "Warm · Cinematic · Considered",
    summary:
      "Lamplight paper, oversized serif headlines and a deep evergreen with amber.",
    description:
      "The flagship direction: a full multi-page bar, kitchen and late-room website with the menu, a working table-and-seat booking flow, occasions and private hire, the house story and contact. Its brand system is two colours and two typefaces — Alder Green and Lamplight Amber, Instrument Serif and Manrope — over warm linen paper.",
    bestFor:
      "Restaurants, bars, pubs and supper clubs with a story worth telling and a room worth photographing.",
    typography: "Instrument Serif + Manrope",
    palette: ["#f4eee3", "#1f3d31", "#d6922f", "#132a21"],
    traits: ["Full multi-page site", "Serif display", "Alder Green + Lamplight Amber", "Working seat booking"],
    href: "/",
    ctaLabel: "Open the full multi-page site",
    metaDescription:
      "Editorial — the flagship hospitality direction for Alder House with Instrument Serif headlines, Alder Green, Lamplight Amber and a working booking flow.",
  },
  {
    slug: "signal",
    index: "02",
    name: "Signal",
    mood: "Clear · Systematic · Modern",
    summary:
      "Bright white, electric cobalt and a visible grid that makes every plate and every time slot legible.",
    description:
      "A crisp, systematic direction built on a visible grid, sharp borders and confident grotesk type, applied to the Alder House menu and booking flow. Cobalt blue does the talking, acid lime marks what's available, and every section earns its place with plain-spoken copy.",
    bestFor:
      "Pubs, casual restaurants, food halls and hospitality groups who want clarity to feel like a feature.",
    typography: "Space Grotesk + Space Mono",
    palette: ["#f5f5f1", "#101211", "#2038e8", "#d9ff4a"],
    traits: ["One-page demo", "Grotesk display", "Visible grid", "Bold blue + lime"],
    href: "/concepts/signal",
    ctaLabel: "Open the live Signal concept",
    metaDescription:
      "Signal — a clear, systematic hospitality direction for Alder House with Space Grotesk, a visible grid and electric cobalt.",
  },
  {
    slug: "nocturne",
    index: "03",
    name: "Nocturne",
    mood: "Dark · Cinematic · Luxurious",
    summary:
      "Midnight ink, champagne gold and a soft glow around large serif type.",
    description:
      "A moody, cinematic direction for cocktail bars, late rooms and restaurants that want to feel unforgettable. Deep near-black surfaces, champagne gold light and oversized Fraunces serif headlines create a slow, filmic atmosphere around the menu, the rooms and the night ahead.",
    bestFor:
      "Cocktail bars, night clubs, wine bars and premium restaurants sold on atmosphere.",
    typography: "Fraunces + Manrope",
    palette: ["#090b0a", "#f4f0e6", "#e2bd7c", "#262b26"],
    traits: ["One-page demo", "Soft serif display", "Dark + gold", "Glow & film grade"],
    href: "/concepts/nocturne",
    ctaLabel: "Open the live Nocturne concept",
    metaDescription:
      "Nocturne — a dark, cinematic hospitality direction for Alder House with Fraunces serif headlines and champagne gold light.",
  },
  {
    slug: "poster",
    index: "04",
    name: "Poster",
    mood: "Bold · Graphic · Unmistakable",
    summary:
      "Heavy uppercase type, hard shadows and colour blocks that refuse to whisper.",
    description:
      "A loud, graphic direction inspired by screen-printed gig posters and street signage, turned up for Alder House. Archivo Black headlines, thick ink borders, hard offset shadows and saturated tomato, butter and blue make every dish, cocktail and late-night invitation impossible to scroll past.",
    bestFor:
      "Pubs, pizza joints, taco bars, music venues and anywhere that wants to be remembered.",
    typography: "Archivo Black + Manrope",
    palette: ["#fff6e3", "#14110f", "#ff4a1f", "#ffd63f", "#2547ff"],
    traits: ["One-page demo", "Heavy display", "Hard shadows", "Saturated blocks"],
    href: "/concepts/poster",
    ctaLabel: "Open the live Poster concept",
    metaDescription:
      "Poster — a bold, graphic hospitality direction for Alder House with Archivo Black headlines, hard shadows and saturated colour.",
  },
];

export const liveConcepts = concepts.filter(
  (concept): concept is Concept & { slug: LiveConceptSlug } =>
    concept.slug !== "editorial",
);

export function getConcept(slug: string): Concept | undefined {
  return concepts.find((concept) => concept.slug === slug);
}

export function getLiveConcept(
  slug: string,
): (Concept & { slug: LiveConceptSlug }) | undefined {
  return liveConcepts.find((concept) => concept.slug === slug);
}

export function conceptMailtoSubject(conceptName: string) {
  return `Website enquiry - ${conceptName} direction (via Alder House demo)`;
}
