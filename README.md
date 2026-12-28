# Alder House — Hospitality-Neutral Multi-Concept Website & Booking Demo

![Alder House home page — the Editorial flagship direction in Alder Green and Lamplight Amber](docs/preview.jpg)

A reusable showcase of **four complete website design directions** for a fictional neighbourhood bar, kitchen and late-night room, **Alder House**, designed and built by **Abhra Works**. Same fictional house, same eight plates and pours, same photography — four distinct visual languages a restaurant, bar, pub or nightclub could compare side by side before commissioning their own site.

The flagship direction is also a working **client-side online booking system**: guests pick a party size, date and sitting, choose a real table and exact seats on an interactive floor plan across four rooms, add a special occasion (birthday, anniversary, date night, business dinner, celebration) with optional extras, confirm a demo booking with a reference and calendar file, and manage or cancel it from the same browser.

The four directions:

1. **Editorial (flagship)** — the full multi-page site at `/`. Warm linen paper, **Alder Green** and **Lamplight Amber**, oversized Instrument Serif headlines, Manrope body copy, warm lamplight-graded hospitality photography, subtle grain and restrained motion.
2. **Signal** — bright off-white, electric cobalt and acid lime; a visible grid, sharp borders, Space Grotesk + Space Mono and plain-spoken copy.
3. **Nocturne** — near-black surfaces, champagne gold light, a soft radial glow, Fraunces serif headlines and a slow, cinematic mood.
4. **Poster** — screen-printed loudness: Archivo Black headlines, thick ink borders, hard offset shadows, rotated stickers, a marquee ticker and saturated tomato, butter and blue blocks.

Built with **Next.js 16.5 (App Router)**, **React 19**, **TypeScript** and **CSS Modules**. No Tailwind, no animation libraries, no external font or image CDNs at runtime — fonts and imagery are self-hosted. There is no backend: the booking flow runs entirely in the guest's browser.

> [!IMPORTANT]
> **This is a design demonstration, not a real venue's record.**
> **Alder House** (`hello@alderhouse.example`, `+351 210 000 000`, `alderhouse.example`, 14 Rua da Rosa, Príncipe Real, Lisbon, founded 2016) is a fictional demo brand. The eight dishes and drinks, menus, prices, rooms, occasions, opening hours and contact details are illustrative demo content. Photography is stock imagery from [Pexels](https://www.pexels.com) used under the [Pexels License](https://www.pexels.com/license/), warm-graded and re-encoded locally — it does not depict a real Alder House. Replace the copy, contact details and imagery before using this site commercially.
>
> **The booking system is a front-end demo.** Bookings are saved in `localStorage` on the visitor's own device. No table is actually reserved, no email or SMS is sent, no payment is taken, and nothing reaches a server. Guests can cancel demo bookings from the same browser. Wire a real booking backend before taking live reservations.
>
> **The studio behind this showcase is Abhra Works** — `hello@abhraworks.studio`. Every "commission", "talk to the studio" and real-enquiry call to action opens an email to Abhra Works, and the footer, concept switcher, comparison page, privacy notice and concept footers say so plainly.

---

## The brand system — two colours, two typefaces

The flagship site is built from **two brand colours and two typefaces**, defined in `brandSystem` (`src/lib/site.ts`) and applied through tokens in `src/app/globals.css`.

| Role | Name | Value | Used for |
| --- | --- | --- | --- |
| Primary colour | **Alder Green** | `#1F3D31` | Deep evergreen for body and display type, dark rooms, buttons, the fixed header, focus rings and the giant footer wordmark |
| Secondary colour | **Lamplight Amber** | `#D6922F` | Warm lamplight for calls to action, italic headline highlights, eyebrow dots, plan markers and accents on dark rooms |
| Primary typeface | **Instrument Serif** | Regular + Italic | Display headlines, menu item names and big editorial statements |
| Secondary typeface | **Manrope** | Variable 200–800 | Body copy, navigation, buttons, forms and the entire booking flow |

Supporting tints and neutrals are derived from the same pair rather than introduced as new brand colours:

- **Green shades:** `--green` `#1f3d31`, `--green-deep` `#132a21` (dark room panels and footer).
- **Amber shades:** `--amber` `#d6922f`, `--amber-soft` `#e9c07a` (amber on dark rooms), `--amber-ink` `#8f570d` (small amber text on light paper, AA contrast). `--iris` maps to `#9c5f10` so per-item accents stay in the amber family.
- **Linen neutrals:** `--paper` `#f4eee3`, `--paper-deep` `#e8dfcf`, `--paper-light` `#fbf7ef`, `--cream` `#f8f2e7` with ink tones `--ink` `#16231d`, `--ink-soft` `#2c3b33`, `--ink-mute` `#556158`. Every body-text pairing clears WCAG AA on its surface.
- Shared primitives in `globals.css` map the old token names onto the new pair: `--accent` → Alder Green, `--accent-deep` → `--green-deep`, `--accent-soft` → light amber, and amber is reserved for accents, `.pill--accent` CTAs (amber surface, ink text) and `.pill--solid` hovers.

The other three concepts keep their own palettes and typefaces on purpose: the showcase is about comparing directions for the same house. Only the flagship site and shared components use the green/amber system.

---

## Quick start

Requires Node.js 20.9 or newer. `.nvmrc` pins Node 22 for local tools, CI and Vercel; the current release was developed and tested with Node 26.15.1 and npm 11.

```bash
npm ci             # reproducible install from package-lock.json (or npm install)
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build (defaults to port 3000)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

### Running without a system-wide Node install (Windows)

If Node is only available as a portable, extracted folder (for example when it was unpacked from a zip archive), prepend it to `PATH` for the session instead of installing anything globally. Adjust `$nodeDir` to the folder where you unpacked Node:

```powershell
$nodeDir = "C:\tools\node-v22.20.0-win-x64"
$env:Path = "$nodeDir;$env:Path"

& "$nodeDir\npm.cmd" ci
& "$nodeDir\npm.cmd" run dev
# production preview, if port 3000 is busy:
& "$nodeDir\npm.cmd" run start -- -p 3001
```

To stop a preview server started in the background on Windows:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
```

---

## What's in the site

Nineteen indexable URLs: eight site pages (including `/book`), eight menu item pages, the concepts hub, three standalone concept demos and the privacy page — see the route table below.

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/(site)/page.tsx`, `home.module.css`, `src/app/(site)/QuickBooking.tsx` | **Concept 01 — Editorial flagship.** Hero ("Come for dinner. Stay for the night."), quick-booking starter, featured plates & pours (4 of 8), marquee band, manifesto, occasions band (five capabilities from `capabilityLinks`), inside-the-house feature, "Design directions" band comparing all four concepts |
| `/book` | `src/app/(site)/book/page.tsx`, `BookFlow.tsx`, `booking.module.css` | **Online booking demo.** A five-step client-side flow: party & time, table & seats on the floor plan, occasion & extras, guest details, confirmation and saved-booking management. Deep-linkable via query parameters. Includes a `<noscript>` fallback |
| `/menu` | `src/app/(site)/menu/page.tsx`, `MenuExplorer.tsx`, `menu.module.css` | Plate & pour archive with category filters (Everything / Kitchen / Bar / Late), counts and a live result count announced with `aria-live` |
| `/menu/[slug]` | `src/app/(site)/menu/[slug]/page.tsx`, shared `menu.module.css` | Eight statically generated item pages — overview facts, story / build / pairing, allergens, principle panel, closer-look image and next item. Every concept's menu cards link here |
| `/occasions` | `src/app/(site)/occasions/page.tsx`, `occasions.module.css` | Occasions & private hire: five anchored sections (`birthdays`, `anniversaries`, `business`, `private-hire`, `big-nights`), the planning process, private-hire rooms, FAQ (`<details>`) and deep links to pre-filled booking occasions. Every concept's capability list links to `/occasions#<id>` |
| `/house` | `src/app/(site)/house/page.tsx`, `house.module.css` | House story: the kitchen, bar and late rooms, beliefs, rooms gallery, the people, and practical details |
| `/concepts` | `src/app/(site)/concepts/page.tsx`, `concepts.module.css` | **Concepts hub.** Hero, legend jump chips, demo note, four alternating comparison cards (preview, mood, description, best for, typography, palette swatches, traits, live-demo CTA) and an Abhra Works enquiry panel |
| `/concepts/signal` | `src/components/concepts/SignalConcept.tsx` + `.module.css` | **Concept 02 — Signal.** Single-page live demo (hero, bento, facts strip, all eight plates & pours, capabilities + process, the house, cobalt contact panel, footer) |
| `/concepts/nocturne` | `src/components/concepts/NocturneConcept.tsx` + `.module.css` | **Concept 03 — Nocturne.** Single-page live demo (glow hero, featured items + trio, menu links, house statement, capability cards, gold contact panel, footer) |
| `/concepts/poster` | `src/components/concepts/PosterConcept.tsx` + `.module.css` | **Concept 04 — Poster.** Single-page live demo (poster hero, ticker, colour-blocked featured items, butter capabilities, the house, tomato contact panel, footer) |
| `/concepts/editorial` | `next.config.ts` redirect | Permanent (308) redirect to `/`, where the Editorial concept lives |
| `/concepts/[slug]` | `src/app/concepts/[slug]/page.tsx` | Dynamic route for the three single-page concepts: validates the slug, per-concept metadata, renders the sticky `ConceptBar` (defined in this file) + the mapped concept component; unknown slugs 404 |
| `/contact` | `src/app/(site)/contact/page.tsx`, `ContactForm.tsx`, `contact.module.css` | Enquiry form for tables, birthdays & anniversaries, private hire, large groups, access, press and more. Validates locally and prepares a pre-filled email to the fictional house address |
| `/privacy` | `src/app/(site)/privacy/page.tsx`, shared `concepts.module.css` | Plain-English privacy note in ten anchored sections, including bookings stored on this device, cookies, the demo disclaimer and Pexels / font credits |
| `not-found` | `src/app/not-found.tsx` | Custom 404 page with full site chrome and helpful links to booking, menu, occasions, concepts and contact |
| `/sitemap.xml` | `src/app/sitemap.ts` | 19 URLs: 8 site pages + 8 menu pages + 3 live concept demos |
| `/robots.txt` | `src/app/robots.ts` | Allows all crawlers, references the sitemap on the `alderhouse.example` origin |
| `/opengraph-image` | `src/app/opengraph-image.tsx` | 1200 × 630 PNG social card, generated with `next/og` in the warm green and amber palette |
| `/icon.svg` | `src/app/icon.svg` | Favicon — Alder Green tile with an amber dot |

Earlier brand, studio and booking-synonym routes are permanently redirected in `next.config.ts`:

| Old route | Redirects to |
| --- | --- |
| `/concepts/editorial` | `/` |
| `/collection` | `/menu` |
| `/collection/:slug` | `/menu/:slug` |
| `/maison` | `/house` |
| `/craft` | `/occasions` |
| `/work` | `/menu` |
| `/work/:slug` | `/menu/:slug` |
| `/studio` | `/house` |
| `/services` | `/occasions` |
| `/reservations` | `/book` |
| `/bookings` | `/book` |
| `/events` | `/occasions` |

### Routing structure

- `src/app/layout.tsx` — root `<html>`/`<body>`, all six font variables, site-wide metadata, an inline script that adds the `js` class, `Restaurant`/`BarOrPub` JSON-LD. No visual chrome.
- `src/app/(site)/layout.tsx` — the flagship site chrome: `Header` (which also exports the decorative `Cursor`), `<main id="main">`, `Footer`. Contains the flagship pages, the `/concepts` hub and its `template.tsx` page-enter transition.
- `src/app/concepts/[slug]/page.tsx` — lives **outside** `(site)`, so the single-page concepts do not inherit the flagship header, footer, cursor or template. They share only the root layout, the sticky `ConceptBar` (defined in that route file), their own concept stylesheet and the shared image assets.
- `src/app/not-found.tsx` — the single 404 page for the whole app; it renders the site chrome (`Header`, `Cursor`, `<main>`, `Footer`) and the 404 content itself.
- Under `cacheComponents` + `partialPrefetching`, unknown dynamic slugs (`/concepts/unknown`, `/menu/unknown`) stream a 200 shell on the first uncached request containing the 404 UI and `<meta name="robots" content="noindex">`, then serve a hard 404 from cache on subsequent requests. Unknown top-level paths return a hard 404 immediately.
- After client-side navigation, Next.js keeps the previous route mounted but hidden; the visible page is always the one inside the current `.page-enter` wrapper.

Supporting files:

- `src/lib/site.ts` — the single site data module: fictional house details (`site`), the brand system (`brandSystem`), the real agency layer (`agency`, Abhra Works), `agencyMailto()`, `defaultAgencySubject`, `primaryNav`, the five occasion links (`capabilityLinks`), the four design directions (`concepts`, `liveConcepts`, `getConcept()`, `getLiveConcept()`, `conceptMailtoSubject()`), and SEO helpers (`socialMetadata()`, `defaultOgImage`).
- `src/lib/menu.ts` — the eight plates and pours (slug, index, name, category, course, price, format, featured, tagline, summary, story, build, pairing, allergens, principle, images, accent, metadata), `featuredMenuItems`, `getMenuItem()`, `getNextMenuItem()`.
- `src/lib/booking.ts` — the complete booking model and pure logic: zones, tables, time slots, date rules, occasions, extras, deterministic seat availability, booking references, `localStorage` persistence, validation helper and `.ics` calendar generation.
- `src/app/globals.css` — brand tokens, reset, shared primitives (`.container`, `.eyebrow`, `.pill`, `.pill--amber`, `.pill--solid`, `.pill--accent`, `.arrow-link`, `.sr-only`), `.reveal`, page-enter keyframes and reduced-motion rules.
- `src/components/` — `Header` (responsive nav + full-screen mobile menu with focus trap, and the `Cursor` export), `Footer` (Explore links, occasion anchors, the Abhra Works demo band and giant wordmark), `Reveal`, `Icons` (inline SVG icons plus the `Marquee` band), `ConceptPreview`, and the shared `components.module.css` stylesheet covering all of them and the 404 page.
- `src/components/concepts/` — the three single-page concept components and their CSS Modules.
- `src/app/fonts/` — local woff2 fonts, TTFs for Open Graph rendering, and a single `OFL.txt` containing every font's copyright notice and SIL Open Font License text.
- `public/images/` — ten site photographs (`hero.jpg`, `bar-pour.jpg`, `house-dining.jpg`, `house-kitchen.jpg`, `occasions-hero.jpg`, `occasions-birthday.jpg`, `occasions-anniversary.jpg`, `occasions-group.jpg`, `private-hire.jpg`, `late-room.jpg`) and `menu/` with a cover and detail photograph for each of the eight items.
- `docs/preview.jpg` — the 1440 × 900 screenshot used at the top of this README; it is not imported or shipped by the app.

### The four design directions

| # | Concept | Live at | Scope | Typography | Palette | Best for |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | **Editorial** | `/` | Full multi-page site — booking, menu, occasions, house, contact, privacy | Instrument Serif + Manrope | Linen paper `#f4eee3`, Alder Green `#1f3d31` (deep `#132a21`), Lamplight Amber `#d6922f` (soft `#e9c07a`, ink `#8f570d`) | Restaurants, bars, pubs and hospitality brands with a story worth telling slowly |
| 02 | **Signal** | `/concepts/signal` | One-page live demo | Space Grotesk + Space Mono | Off-white `#f5f5f1`, ink `#101211`, cobalt `#2038e8`, lime `#d9ff4a` | Venues and hospitality groups who want clarity and energy to feel like a feature |
| 03 | **Nocturne** | `/concepts/nocturne` | One-page live demo | Fraunces + Manrope | Midnight `#090b0a`, cream `#f4f0e6`, champagne gold `#e2bd7c`, moss `#262b26` | Cocktail bars, supper clubs, nightclubs and late-night rooms sold on atmosphere |
| 04 | **Poster** | `/concepts/poster` | One-page live demo | Archivo Black + Manrope + Space Mono | Cream `#fff6e3`, ink `#14110f`, tomato `#ff4a1f`, butter `#ffd63f`, blue `#2547ff` | Pubs, diners, pop-ups, food culture and anyone who wants to be remembered |

All four tell the same story with the same eight fictional plates and pours and the same self-hosted photographs. Shared behaviour:

- **`ConceptBar`** — a sticky ink bar on the three single-page concepts: "All concepts" back link, four-concept switcher with `aria-current="page"`, live concept indicator, and an Abhra Works "Demo by…" mailto CTA. At ≤840 px it collapses to a compact counter (e.g. `02 / 04 · Signal`) with shortened labels.
- **Menu cards** link to the Editorial item pages at `/menu/[slug]` — the concepts don't duplicate the long-form story, build and pairing notes.
- **Occasion capabilities** link to the anchored Editorial sections at `/occasions#birthdays`, `#anniversaries`, `#business`, `#private-hire`, `#big-nights`.
- **Booking calls to action** link to `/book`, `/occasions` and `/menu` so each concept feels like a complete hospitality site.
- **Contact panels** explain that the concept was made for the fictional Alder House and route real enquiries to Abhra Works via `agencyMailto(conceptMailtoSubject("<Concept>"))`, with a secondary link to `/concepts`.
- **Footers** restate that Alder House is a fictional demo brand and credit Abhra Works.
- Each concept sets its own background, fonts and `:focus-visible` colours on a scoped `.root` wrapper, overrides the global heading font inside that wrapper, keeps its keyframes module-local and uses `overflow-x: clip`.
- The **Poster** ticker marquee and rotating star confirmations, the **Nocturne** hero motion and scroll line, and the **Signal** live pulse all stop under `prefers-reduced-motion: reduce`; all content stays static and visible.

#### How the concepts are wired

1. `concepts` in `src/lib/site.ts` is the single source of truth: slug, index, name, mood, summary, description, best-for, typography, palette swatches, traits, live `href`, CTA label and meta description. `liveConcepts` filters out `editorial` (whose `href` is `/`).
2. `src/app/(site)/concepts/page.tsx` renders the comparison hub from that data, using `ConceptPreview` for each card's mini-poster. Each card has `id={concept.slug}`, so `/concepts#editorial`, `/concepts#signal`, `/concepts#nocturne` and `/concepts#poster` are deep-linkable.
3. The home page's "Design directions" band (`src/app/(site)/page.tsx`) also maps `concepts` with `ConceptPreview`.
4. `src/app/concepts/[slug]/page.tsx` prerenders each `liveConcepts` entry via `generateStaticParams`, validates the slug in `generateMetadata` and the page, renders `<ConceptBar current={slug} />` (defined in the same file, styled by `components.module.css`) and the matching component from its `conceptComponents` map.
5. `src/app/sitemap.ts` adds every live concept automatically.

#### Adding a fifth direction

1. Add a `Concept` entry to `concepts` in `src/lib/site.ts` (pick a new slug and add it to `ConceptSlug`).
2. Build `src/components/concepts/<Name>Concept.tsx` + `.module.css` and register it in the `conceptComponents` map in `src/app/concepts/[slug]/page.tsx`.
3. Add a preview variant to `ConceptPreview.tsx` (used on `/concepts` and the home directions band) and its styles in `components.module.css`.
4. Nothing else is required for routing, sitemap or the concept switcher — they all derive from `concepts` in `site.ts`. If the new concept should be the full site rather than a one-page demo, the patterns to copy are in `src/app/(site)/`.

> Palette note: text/accent pairings are chosen for contrast — amber surfaces only carry ink text, small amber text on light paper uses `--amber-ink`, `--ink-mute` clears AA on `--paper-deep`, lime is used only with ink text, and cream on cobalt, ink on tomato and cream on blue all exceed WCAG AA. When adding a direction, check text contrast before choosing accent combinations.

---

## The online booking system

Everything on `/book` is a **front-end demonstration** of a table, seat and occasion booking flow. It is deliberately honest: a disclosure at the top of the flow, at the confirm step and in the confirmation panel says this is a demo, that bookings are stored only in this browser and that no real table is reserved, no email is sent and no payment is taken.

### The guest journey

| Step | Heading | What the guest does |
| --- | --- | --- |
| 1 | **When are you coming?** | Picks a party of 1–8 (with a link to private hire for 9+), a date from the next 21 nights, and a sitting |
| 2 | **Choose your table & seats** | Switches between rooms, picks a table on its floor plan, then picks exactly as many seats as the party from the seat picker |
| 3 | **Make it an occasion** | Chooses a special occasion (or "Just dinner"), adds a note for the kitchen, and picks optional extras; a summary column keeps a running total |
| 4 | **Almost there** | Enters name, email, optional phone and optional dietary/access notes, reviews the booking summary and confirms the demo booking |
| 5 | **Your table is booked** | Sees the demo reference, booking recap, a `.ics` calendar download and the saved demo booking |

Step 1 also lists **saved demo bookings** with a calendar download and a two-stage **Cancel booking** action. Cancelling asks for confirmation first, then removes the booking, releases its seats on the floor plan and announces the cancellation (with the reference) in a `role="status"` message.

### Rules the demo enforces

- **Party size:** 1–8 online. Tables must fit the party (`tableFitsParty`): the bar counter accepts 1–2 only; every other table needs at least as many seats as the party and at most two spare seats. A party of 4 can choose a four- or six-seat table, never a two-seat table or the eight-seat long table. A party of 9+ is pointed to `/occasions#private-hire`.
- **Dates:** `today` plus the next 20 nights (21 cards, `BOOKING_DAYS_AHEAD = 20`). Mondays are the house day off: the card is disabled and labelled "Closed"; `getTimesForDate()` returns no slots.
- **Sittings:** lunch 12:00–14:00 (five half-hour slots), dinner 17:30–21:30 (nine slots). Friday and Saturday add the Late sittings 22:00, 22:30 and 23:00. Non-late nights hide the late slots, and switching to a date/time where the Late room is closed moves the room back to the Main room.
- **Rooms & floor plans (`zones`):**
  - **Main room** — 6 tables: M1 Window (2), M2 Wall (2), M3 Banquette four (4), M4 Kitchen four (4), M5 Round six (6), M6 Long table (8).
  - **Bar counter** — one long marble counter B with 8 stools, bookable for 1–2 guests only.
  - **Terrace** — 4 tables: T1 Terrace two (2), T2 Corner two (2), T3 Garden four (4), T4 Pergola six (6).
  - **Late room** — 3 tables: L1 Booth four (4), L2 Listening six (6), L3 Late corner (2). Open at 22:00+ on Fridays and Saturdays only.
  - 14 tables in total. Each zone tab shows how many tables are selectable at the chosen sitting; closed rooms are disabled.
- **Seats:** after choosing a table, the seat picker draws each seat around the table or along the counter. Guests must pick exactly `party` seats before continuing. Occupied seats are disabled and described as "taken" or "held by your saved booking".
- **Deterministic availability:** `getTableAvailability()` hashes `date|time|tableId|seat` to decide which seats are already held by the "house". Base rates are 0.12 at lunch, 0.18 at dinner and 0.15 late, with small modifiers for prime dinner sittings (19:30–21:00), Friday/Saturday dinner, small Main-room tables and large tables, clamped between 0.05 and 0.36. The result is a convincing, stable spread of free tables without a server. Locally saved demo bookings block their own seats on top of this.
- **Statuses:** each table is `available`, `full`, `too-small`, `too-large` or `zone-closed`, with a plain-language label used in the plan and the table list (for example "Only 1 seat left — needs 2", "Seats 6 — best for a smaller group", "Opens at 22:00, Fri & Sat").

### Occasions and extras

- **Occasions (`occasionOptions`):** Just dinner (`none`), Birthday (`birthday`), Anniversary (`anniversary`), Date night (`date-night`), Business dinner (`business`), Other celebration (`celebration`). Each has its own note prompt placeholder, and the selected occasion and note flow into the summary, the saved booking and the calendar file.
- **Extras (`addOns`):**

  | Extra | Price | Note |
  | --- | --- | --- |
  | Sparkling toast | €28 | A chilled bottle of Portuguese sparkling wine, poured as you sit |
  | Celebration cake | €32 | Burnt honey cake with crème fraîche, brought out with candles |
  | Flowers on the table | €22 | A small seasonal arrangement from neighbours Flor da Rosa |
  | Quiet corner | Free | Seated away from the speakers and the door where possible |
  | Step-free route | Free | Step-free entry, an accessible table and room for a wheelchair or pram |

- The summary sidebar (desktop) and the compact summary row (mobile) show the table, seats, occasion and extras total as the guest moves through the steps.

### Guest details, reference and calendar

- **Validation (`validateGuest`):** name (at least 2 characters) and a valid-looking email are required; phone is optional but validated if entered; dietary/notes is optional with a 500-character limit. Errors appear inline, are wired with `aria-invalid` / `aria-describedby`, and focus moves to the first invalid field.
- **Reference format:** `AH-YYMMDD-XXXX` — the booking date's year, month and day, plus a four-character token from an unambiguous alphabet (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, generated with `crypto.getRandomValues`). Example: `AH-261226-RFJJ`.
- **Storage:** saved in `localStorage` under the key **`alderhouse.bookings.v1`** as an array of `DemoBooking` records (reference, createdAt, date, time, party, zone, tableId, tableName, seats, occasion, occasionNote, addOns, dietary, guestName, guestEmail, guestPhone). Loading is defensive (`isDemoBooking`, try/catch) so private mode or corrupt storage never breaks the page.
- **Calendar file:** "Add to calendar" builds an `.ics` download (`alderhouse-<reference>.ics`) with a two-hour VEVENT starting at the booked time, the table, room, seats, occasion, extras, notes and the line "This is a demonstration booking. No table is reserved and no payment was taken."
- **Saved list:** after confirming, the booking appears under "Saved demo bookings" on step 1, survives a reload, and can be cancelled there. Reloading `/book` reopens the saved list with the flow ready for a new booking.

### Deep links and hand-offs

- **`/book?party=4&date=2026-12-26&time=20:00&step=table`** opens the flow with party, date and time pre-set. Valid values are checked against the open days and sittings; any invalid, closed or past value falls back safely. `step=table` jumps straight to step 2 when the combination is valid.
- **`/book?occasion=birthday`** (also `anniversary`, `celebration`, `date-night`, `business`) pre-selects that occasion on step 3. The occasions page uses this for its "Birthday", "Anniversary" and "Big night" calls to action. With a valid party/date/time in the same URL, the occasion is already chosen when the guest reaches step 3.
- **Home quick-booking (`src/app/(site)/QuickBooking.tsx`):** a plain `GET` form to `/book` with party, date and time fields, upgraded in the browser to a validated redirect to `/book?party=…&date=…&time=…&step=table`. Without JavaScript it still submits to `/book` as a normal GET form. Time options adapt to the selected date (closed Mondays, late slots only on Friday/Saturday), and today's date is only read once the browser is live so the prerendered markup never disagrees with the visitor's calendar.
- **No JavaScript:** `/book` is still served with status 200, its hero and details render, and a `<noscript>` panel explains that the picker, seat plan and saved bookings need JavaScript, linking to the menu, occasions and contact pages, and giving the phone number and `hello@alderhouse.example` as direct alternatives.

### Architecture

- `src/lib/booking.ts` is pure data and logic with no React or DOM dependency except guarded `window.localStorage` access: zones, tables, slots, date helpers, occasion and extra options, availability, references, storage, and `.ics` generation.
- `src/app/(site)/book/BookFlow.tsx` is the client wizard. It reads URL search params (wrapped in `<Suspense>` by `page.tsx`), derives the 21 date cards, availability maps, seat state and summaries with `useMemo`, keeps focus and announcements accessible, and resets cleanly with a `key` whenever the URL params change.
- **Hydration-safe by design:** both `BookFlow` and `QuickBooking` gate browser-only reads (today's date, `localStorage`) behind `useSyncExternalStore(emptySubscribe, () => true, () => false)`, rendering the server-safe shell first and the live flow after hydration. Initial step-2 state is computed by `getInitialFlowState(searchKey)` rather than in an effect, so there is no hydration mismatch and no setState-in-effect.
- There are **no API routes, no POST requests, no cookies and no analytics**. The booking page makes no network calls after load.
- The privacy note (`/privacy#bookings`) tells visitors the storage key, what is kept, that it stays on their device and how to remove it.

### Turning the demo into a real booking system

Replace the three seams in `src/lib/booking.ts` and `BookFlow.tsx`:

1. **Availability:** swap `getTableAvailability()`'s hash for a real availability endpoint or database query keyed by date, time, table and seat.
2. **Persistence:** replace `loadBookings` / `saveBookings` and the confirm handler's `localStorage` write with a `POST` to your reservation service, returning a real reference and handling conflicts (a seat taken between selection and confirmation).
3. **Notifications:** send the confirmation email/SMS server-side, and update the demo disclosure text, the "demo" wording in the confirmation and `.ics` description, the privacy note (`/privacy`), the JSON-LD `potentialAction` and this README.

Table/zone/slot/occasion/extra definitions stay in `booking.ts`, so the picker UI follows automatically. If you keep the demo online, keep the demo disclosure visible on the page.

---

## Contact form

`/contact` uses a validated hand-off rather than a server submit:

- **Required:** name (2+ characters), email (basic pattern), enquiry type and message (20–4,000 characters).
- **Optional:** occasion (Just dinner, Birthday, Anniversary or proposal, Date night, Business dinner, Big night or celebration, Private hire), party size (1–2 up to 40+ guests), item of interest (the eight menu items), preferred date or time, and how the visitor heard about the house.
- **Enquiry types:** A table or general question, Birthday or anniversary, Private hire & buyouts, Large group (9+ guests), Menu, allergies or access, Press & collaborations, Something else.
- Errors appear inline, are wired with `aria-invalid` / `aria-describedby`, and focus moves to the first invalid field. A valid submit builds a plain-text email, **opens the visitor's email app via a `mailto:` link to `hello@alderhouse.example`**, and shows an honest status panel ("Nothing has been sent yet") with buttons to reopen the email or copy the message to the clipboard. Editing any field clears the notice. There is no server request, no POST, no storage and no fake "sent" confirmation.

---

## Interaction details worth knowing

- **Page transitions.** `src/app/(site)/template.tsx` re-mounts on navigation inside the flagship chrome and plays a short, GPU-friendly page-enter animation. `scroll-behavior: smooth` is disabled under reduced motion.
- **Reveal-on-scroll.** `Reveal` adds `is-inview` when an element enters the viewport. Reveals only hide content when JavaScript has run (the inline script in `src/app/layout.tsx` adds a `js` class to `<html>`), so content stays visible without JS. The `mask` variant measures its own layout box on scroll instead of relying on `IntersectionObserver`, because its clip starts at zero height.
- **Cursor.** The native cursor is always kept. On fine pointers, hovering elements marked with `data-cursor="..."` shows a small accent pill that follows the pointer. It is purely decorative and disabled for touch and reduced motion.
- **Header.** Becomes opaque with a light blur after scrolling. On screens up to 920 px it collapses into a full-screen menu with dialog semantics, focus trapping, `Escape` to close and body scroll lock; clicking a menu link closes it before navigating. The five primary nav items are Menu, Occasions, The house, Concepts and Contact; the header CTA is "Book a table" → `/book`. The footer's Explore list carries the same links plus Home and occasion anchors.
- **Menu filters.** Client-side filtering in `MenuExplorer.tsx`; buttons use `aria-pressed`, show counts (`Everything 08`, `Kitchen 04`, `Bar 03`, `Late 01`) and the count ("Showing 04 of 08 plates & pours") is announced through `aria-live="polite"`.
- **Occasions anchors.** The hero index and footer links jump to `#birthdays`, `#anniversaries`, `#business`, `#private-hire` and `#big-nights`; `scroll-margin-top` keeps headings clear of the fixed header. The FAQ uses native `<details>` / `<summary>`.
- **Quick booking validation.** `QuickBooking` clamps party to 1–8, offers only open dates and valid sittings for the chosen date, and keeps its state in the URL (the `/book` step 1 can be returned to with the same party/date/time).

---

## Customising the site

### Brand system, demo house and agency details

Edit `src/lib/site.ts`:

| Field | Used for |
| --- | --- |
| `brandSystem` | Documents the two brand colours (Alder Green `#1F3D31`, Lamplight Amber `#D6922F`) and two typefaces (Instrument Serif, Manrope) with names, hex values, roles and usage guidance |
| `site.name`, `logoFirst`, `logoSecond`, `shortName` | Logo wordmark (`Alder House`), titles, metadata, footer, JSON-LD |
| `site.tagline`, `description` | Titles, metadata, Open Graph, JSON-LD |
| `site.email`, `site.phone`, `site.phoneHref` | Fictional demo details: footer, contact page, booking `<noscript>` fallback, privacy page, JSON-LD, `mailto:` / `tel:` handoff in the demo form |
| `site.addressLine`, `location`, `locationCity`, `locationCountry`, `locationCountryCode`, `locationLine` | Hero strip, footer, contact page, house page, JSON-LD address |
| `site.coordinates`, `founded` | House page details, JSON-LD `geo` and `foundingDate` |
| `site.availability`, `copyrightYear` | Footer status line and copyright. `copyrightYear` is a static string so prerendered output stays deterministic |
| `site.hours`, `site.kitchenNote` | Reference opening hours used when updating page copy and the JSON-LD `openingHoursSpecification` in `src/app/layout.tsx` |
| `site.url` | Canonical, sitemap, robots, Open Graph URLs and JSON-LD. Reads `NEXT_PUBLIC_SITE_URL`, falling back to `https://alderhouse.example` |
| `agency.name`, `agency.email`, `agency.role`, `agency.note` | The real studio behind the showcase — Abhra Works. Used in the footer demo band, concept bar, concept contact panels, concept footers, `/concepts` closing panel and privacy notice |
| `agencyMailto(subject, body?)`, `defaultAgencySubject` | Builds the `mailto:hello@abhraworks.studio` links used for real enquiries; default subject is "Website design enquiry - via the Alder House demo" |
| `primaryNav`, `capabilityLinks` | Header/footer navigation and the five `/occasions` anchors (`id`, `label`, `blurb`) |

Colour tokens (`--green`, `--green-deep`, `--amber`, `--amber-ink`, `--amber-soft`, neutrals, ink) live at the top of `src/app/globals.css`. To re-skin the flagship site, change the values there, update the matching hex values in `brandSystem` and the Editorial entry of `concepts` (both in `src/lib/site.ts`), and refresh `src/app/opengraph-image.tsx` and `src/app/icon.svg`.

Hero copy, house story, occasions copy, FAQ and closing sections live directly in the page files under `src/app/(site)/`. Concept copy lives in each concept component (`src/components/concepts/`), with summaries and comparison facts in `concepts` inside `src/lib/site.ts`. There is no CMS.

### Menu content

Everything about an item lives in the `MenuItem` type in `src/lib/menu.ts`. To add or remove a dish or drink, edit the `menuItems` array — the `/menu` grid, filters and counts, `/menu/[slug]` static routes, homepage featured selection, sitemap, next-item navigation, the contact form's "item of interest" list **and every concept's menu grid** derive from it.

Useful fields when swapping content:

- `slug` — URL segment, e.g. `alder-negroni` → `/menu/alder-negroni`.
- `index` — display order number (`"01"`…`"08"`); item pages show `Item 05 / 08`-style numbering.
- `category` — any of `Kitchen`, `Bar`, `Late`; drives the `/menu` filters and counts.
- `featured` — `true` puts the item on the homepage grid (four are featured by default) and in the Nocturne/Poster concept selections.
- `course`, `price`, `format` — the short facts shown on cards and item pages.
- `cover`, `coverAlt`, `coverShape` (`portrait` | `landscape` | `square`), `coverPosition` — card image, alt text and crop.
- `detail`, `detailAlt`, `detailCaption` — the closer-look image used inside the item page.
- `tagline`, `summary`, `story`, `build`, `pairing`, `allergens` — overview lede, the three numbered story blocks (story, build, pairing) and allergen notes.
- `principle`, `principleNote` — shown in the "In the details" pull-quote panel; written as a point of view, not a fabricated customer testimonial or sales metric.
- `accent` — per-item colour used for accent text and the next-item band (kept in the Alder Green / Lamplight Amber family).
- `metaDescription` — page description used in search and social metadata.

When replacing images, keep roughly the same aspect ratio as the original for the chosen `coverShape`, use compressed JPEGs (the existing set is 1200–2200 px on the long edge), keep them under `public/images/menu/` and update the alt text to describe what is actually in the new image.

### Booking configuration

All in `src/lib/booking.ts` unless noted:

- `MAX_ONLINE_PARTY` (8) and `BOOKING_DAYS_AHEAD` (20) control the party buttons and the 21 date cards. The contact form's party-size list is separate in `ContactForm.tsx`.
- `zones` and `tables`: names, taglines, room descriptions, table labels, seat counts, shapes (`round` | `rect` | `counter`), floor-plan coordinates (`x`, `y` as percentages) and notes. Changing a table's seats updates its floor-plan button, seat picker, fitting rules and availability automatically.
- `timeSlots` (and the derived `lunchSlots`, `dinnerSlots`, `lateSlots`), `isLateSlot()`, `isOpenDay()` (Mondays closed) and `isLateNight()` (Friday/Saturday late) define the sitting rules.
- `occasionOptions`, `addOns` (labels, prices in euros, notes) and `getOccasion()` drive step 3.
- Availability tuning lives in `getTableAvailability()` (base rates and modifiers).
- `STORAGE_KEY` (`alderhouse.bookings.v1`) — bump the version suffix if you change the shape of `DemoBooking`, and update the key named in `src/app/(site)/privacy/page.tsx`.
- Booking summary labels, validation messages and confirmation copy live in `BookFlow.tsx`; `validateGuest()` holds the name/email/phone rules.
- If you change opening hours, update both `site.hours` and the JSON-LD `openingHoursSpecification` in `src/app/layout.tsx` (and check the FAQ copy on `/occasions`).

### Contact form options

`src/app/(site)/contact/ContactForm.tsx` contains the `enquiryTypes`, `occasions`, `partySizes` and `origins` option lists, the field validation rules and the `buildBrief()` function that produces the email subject (`<enquiryType> — <name>`) and body. The item-of-interest list is derived from `menuItems`. Update the intake choices there. If you later add a real form backend, remember to update the privacy page and remove the "Nothing has been sent yet" handoff language.

### Images, fonts and social card

- **Images.** `public/images/*.jpg` for the site and `public/images/menu/<slug>-cover.jpg` / `<slug>-detail.jpg` for the eight items. They are served through `next/image` with explicit `sizes` per usage, so run behind a host that supports the Next.js image optimizer (Vercel, or `next start` on a Node server).
- **Image grade.** Every photograph was cropped, warm-graded toward lamplight (gentle warmth, softened highlights, slight saturation lift), sharply re-encoded as JPEG and saved locally, so stock imagery sits beside the linen, green and amber palette.
- **Fonts.** `src/app/fonts/` holds all six families as woff2, registered via `next/font/local` in `src/app/layout.tsx` as CSS variables: `--font-instrument-serif` and `--font-manrope` (used by the flagship site), plus `--font-space-grotesk`, `--font-space-mono`, `--font-fraunces` and `--font-archivo-black` (concept-only, `preload: false` so they stay off the main site's network waterfall). The TTF copies of Instrument Serif are only read by `src/app/opengraph-image.tsx` (`next/og` cannot use woff2).
- **Social card.** `opengraph-image.tsx` uses `next/og` ImageResponse with the local TTFs in the green/amber palette. Satori requires explicit `display: flex` on every box that lays out children. If you change brand copy, adjust the text there too.

### Environment variables

| Variable | Default | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://alderhouse.example` | Absolute origin used for canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` and JSON-LD. Set it in `.env.local` for local overrides or in your host's build settings for production. Because canonical URLs are resolved at build time, redeploy after changing it. |

`.env.example` documents the variable; copy it to `.env.local` to override it locally. Every `.env*` file is git-ignored except `.env.example`.

---

## SEO, metadata and social sharing

- Root metadata and the `Restaurant` / `BarOrPub` JSON-LD live in `src/app/layout.tsx`; title template is `%s - Alder House` (default title `Alder House - Bar, kitchen & late rooms`). The JSON-LD includes the fictional address, geo, phone, price range, `acceptsReservations: true`, `servesCuisine`, and `openingHoursSpecification` matching the house hours: Tuesday–Thursday 12:00–00:00, Friday–Saturday 12:00–02:00, Sunday 12:00–23:00, with no Monday entry (closed). The home page adds a `potentialAction` `ReserveAction` pointing at `/book`.
- Every indexable page sets a unique title, description and canonical path on the `https://alderhouse.example` origin. Concept pages append a concept-specific title in the template.
- Pages that define their own `openGraph` / `twitter` metadata use `socialMetadata()` from `src/lib/site.ts` so they keep the shared 1200 × 630 `/opengraph-image` and `og:site_name = "Alder House"` (Next.js replaces file-based OG metadata when a page supplies its own). **If you add a page with a custom `openGraph` object, spread `socialMetadata()` into it.**
- `sitemap.ts` enumerates the eight site pages (`/`, `/book`, `/menu`, `/occasions`, `/house`, `/concepts`, `/contact`, `/privacy`), every menu item from `menuItems` and every live concept from `liveConcepts` — 19 URLs. It intentionally omits `lastModified` so static builds stay deterministic.
- `robots.ts` allows all user agents and points at the sitemap.
- `src/app/icon.svg` is the favicon; the viewport sets `themeColor` and `colorScheme`.

---

## Accessibility and motion

- Semantic landmarks (`header`, `nav`, `main`, `footer`), a skip link as the first tab stop, and visible `:focus-visible` outlines — with per-concept focus colours tuned to each palette.
- All four palettes are checked to WCAG AA contrast for every piece of text. On the flagship site, `--ink-mute` `#556158` clears 4.5:1 on `--paper`, `--paper-deep` and `--paper-light`; `--amber-ink` is used for small amber text on light paper; `--amber-soft` is reserved for surfaces and accents on dark rooms; amber buttons always carry ink text.
- Each concept page has one visible `<h1>`, one `<main id="main">` and a single page-level `header` (`ConceptBar`); the concept's own top bar is a non-landmark `<div>`.
- Mobile menu: `aria-expanded` / `aria-controls`, `role="dialog"`, `aria-modal`, focus moved into the menu and restored on close, Tab/Shift+Tab trapping, `Escape` to close, scroll lock.
- Decorative icons, index punctuation, the Poster ticker, glows and reveal shapes are hidden from assistive tech; menu cards, next-item links and related-item links take their accessible name from their visible text.
- **Booking flow:** grouped controls use `role="group"` with labels; selection buttons use `aria-pressed`; the stepper announces the current step with `aria-current="step"`; step headings receive focus after each step change; date cards, table buttons, seat buttons and zone tabs include their visible label inside the accessible name (WCAG 2.5.3); the seat hint and table notices use polite live regions; form errors are announced and associated; unavailable floor-plan tables no longer rely on reduced opacity, so their labels stay above AA contrast.
- Contact form errors are announced and associated with their fields; the handoff panel uses `role="status"`.
- `prefers-reduced-motion: reduce` removes reveal transitions, marquee tickers (flagship and Poster), the rotating Poster stars and burst, hero intro motion, the cursor pill, the Nocturne hero/scroll-line motion, the Signal pulse and smooth scrolling while leaving everything visible. The single-page concepts only animate with CSS; all text is fully visible once the short intro completes and immediately under reduced motion.
- Without JavaScript, reveals and page transitions are never hidden; the home quick-booking form still submits as a plain GET form to `/book`; `/book` shows its `<noscript>` fallback with phone and email; the contact form's native HTML validation still helps and the email address remains available as a direct `mailto:` link.

---

## Quality checks

Verified before hand-off with the production build (`npm run build`, `npm run start`), `npm run lint`, `tsc --noEmit`, and Playwright + axe-core against the running production server:

- **Page audit:** all 19 routes at 360, 768, 1024 and 1440 px (76 page loads) — no horizontal overflow, no console or page errors, all images loaded, no text stuck below visible opacity, all reveal content visible after scrolling, every `<h1>`/`<main>` present, canonical/OG/Twitter metadata on the `alderhouse.example` origin.
- **Booking flow checks (39/39):** demo disclosure; 21 dates; Monday closed/disabled; party default; step 2 rooms/tables/seats; step 3 occasion note, extras total and summary; step 4 validation, focus and ARIA wiring; confirmation, reference, `localStorage` persistence and saved list; `.ics` download; reload persistence; saved seats held on the reloaded floor plan; cancel confirmation, removal and message; home quick-booking hand-off with retained state; occasions deep link with preselect; no-JS `/book` fallback without overflow; zero console errors.
- **Interaction checks (63/63):** header scrolled state, current-page nav state, skip link, mobile menu open / focus trap / Escape / close-on-navigate, menu category filters and counts, menu card navigation, occasion anchors below the fixed header, occasion deep links, FAQ `<details>`, contact validation → `mailto:` handoff → clipboard copy → notice clearing (and no POST), privacy anchors and storage-key disclosure, 404 status and helpful links, concepts hub cards/legend anchors/Abhra Works mailto CTAs, concept switcher navigation, concept menu links and occasion anchors resolving, mobile concept bar, `/concepts/editorial` 308 → `/`, reduced motion (flagship and all three concepts), and no-JS behaviour.
- **axe-core** (WCAG 2.0/2.1/2.2 A + AA and best-practice rules): **0 violations** across all 19 routes plus the open mobile menu, contact form error state, booking steps 1–5 (including floor plan, seat picker, extras, guest-detail errors, confirmation, saved list with cancel confirmation) and the no-JS `/book` fallback.
- **Static checks:** per-page metadata/canonical/OG/Twitter tags, `og:image` 1200 × 630 PNG, 19 sitemap URLs, robots file, JSON-LD (including Fri/Sat 02:00 close, Sunday 23:00 close, no Monday hours), all twelve redirects, home links to booking/menu/occasions/house/contact/concepts, hard 404 for unknown top-level paths, and `noindex` 404 UI (soft or hard) for unknown menu and concept slugs.
- **Manual screenshot review** of all twelve flagship, concept and privacy templates at 1440 px and 360 px, spot checks at 768 px and 1024 px (no horizontal overflow or console errors in any of the 36 captures), and of the booking wizard steps at 1440 px and 360 px; responsive checks at 360, 768, 1024 and 1440 px.

The Playwright + axe-core QA scripts used during development live outside the repository and are not part of the app or its dependencies. On GitHub, the CI workflow in `.github/workflows/ci.yml` runs lint, type-check and build for every push and pull request.

---

## Imagery credits

All photographs are from **Pexels** and used under the [Pexels License](https://www.pexels.com/license/). Each was cropped, warm-graded, re-encoded and saved locally in `public/images/`; the site makes no runtime requests to Pexels. Source photo pages follow the pattern `https://www.pexels.com/photo/<id>/`. The same photographs are reused across all four design concepts.

| Subject | Local file | Pexels photo |
| --- | --- | --- |
| Hero — candlelit table and warm bar interior | `hero.jpg` | [12284841](https://www.pexels.com/photo/12284841/) (Katie Cerami) |
| Bartender pouring a cocktail | `bar-pour.jpg` | [34575937](https://www.pexels.com/photo/34575937/) (Andrea Prochilo) |
| Full house dining | `house-dining.jpg` | [6715103](https://www.pexels.com/photo/6715103/) (cottonbro studio) |
| Kitchen at work | `house-kitchen.jpg` | [30083621](https://www.pexels.com/photo/30083621/) (Deane Bayas) |
| Occasions hero — a table set for a celebration | `occasions-hero.jpg` | [6288697](https://www.pexels.com/photo/6288697/) (cottonbro studio) |
| Birthday celebration | `occasions-birthday.jpg` | [3831785](https://www.pexels.com/photo/3831785/) (cottonbro studio) |
| Anniversary toast | `occasions-anniversary.jpg` | [5911135](https://www.pexels.com/photo/5911135/) (Katerina Holmes) |
| Group celebrating together | `occasions-group.jpg` | [8922191](https://www.pexels.com/photo/8922191/) (Ron Lach) |
| Private-hire room | `private-hire.jpg` | [8112771](https://www.pexels.com/photo/8112771/) |
| Late room | `late-room.jpg` | [4997854](https://www.pexels.com/photo/4997854/) (Rachel Claire) |
| Ember Bread — cover / detail | `menu/ember-bread-cover.jpg`, `menu/ember-bread-detail.jpg` | [4881596](https://www.pexels.com/photo/4881596/), [1079020](https://www.pexels.com/photo/1079020/) |
| Charred Leek — cover / detail | `menu/charred-leek-cover.jpg`, `menu/charred-leek-detail.jpg` | [18446102](https://www.pexels.com/photo/18446102/), [20323424](https://www.pexels.com/photo/20323424/) |
| Wood-Fired Sea Bass — cover / detail | `menu/sea-bass-cover.jpg`, `menu/sea-bass-detail.jpg` | [30240460](https://www.pexels.com/photo/30240460/), [19615788](https://www.pexels.com/photo/19615788/) |
| Chestnut & Shiitake Tagliatelle — cover / detail | `menu/tagliatelle-cover.jpg`, `menu/tagliatelle-detail.jpg` | [15820588](https://www.pexels.com/photo/15820588/), [32623054](https://www.pexels.com/photo/32623054/) |
| Alder Negroni — cover / detail | `menu/alder-negroni-cover.jpg`, `menu/alder-negroni-detail.jpg` | [37894022](https://www.pexels.com/photo/37894022/), [30133464](https://www.pexels.com/photo/30133464/) |
| Smoked Old Fashioned — cover / detail | `menu/smoked-old-fashioned-cover.jpg`, `menu/smoked-old-fashioned-detail.jpg` | [2466319](https://www.pexels.com/photo/2466319/), [15374147](https://www.pexels.com/photo/15374147/) |
| Fig Leaf Spritz — cover / detail | `menu/fig-leaf-spritz-cover.jpg`, `menu/fig-leaf-spritz-detail.jpg` | [11912754](https://www.pexels.com/photo/11912754/), [37021539](https://www.pexels.com/photo/37021539/) |
| Burnt Honey Custard Tart — cover / detail | `menu/burnt-honey-tart-cover.jpg`, `menu/burnt-honey-tart-detail.jpg` | [29283879](https://www.pexels.com/photo/29283879/), [9957548](https://www.pexels.com/photo/9957548/) |

Photographer names are included where Pexels lists them publicly; IDs are the reliable source reference. Replace these with real photography of the actual venue and dishes (with permission and correct alt text) before presenting the fictional menu as real.

---

## Fonts and licenses

All six families are bundled locally in `src/app/fonts/`. Their SIL Open Font License 1.1 notices are collected, one after another, in the single file `src/app/fonts/OFL.txt`:

- **Instrument Serif** — Regular and Italic (`InstrumentSerif-*.woff2`). Flagship display headlines and pull quotes.
- **Manrope** — variable weight 200–800 (`Manrope-Variable.woff2`). Flagship body copy, navigation, buttons, forms and booking flow; Nocturne and Poster supporting text.
- **Space Grotesk** — variable weight 300–700 (`SpaceGrotesk-Variable.woff2`). Signal display and body copy.
- **Space Mono** — Regular and Bold (`SpaceMono-*.woff2`). Signal labels, tags and stats; Poster mono captions.
- **Fraunces** — variable weight 300–700, normal and italic (`Fraunces-Variable.woff2`, `Fraunces-Italic-Variable.woff2`). Nocturne headlines.
- **Archivo Black** — Regular (`ArchivoBlack-Regular.woff2`). Poster headlines.

`OFL.txt` ships next to the font files and each license permits bundling and self-hosting.

---

## Deployment

The site is fully static/prerendered with Next.js and can run on any Node.js host or Vercel. It needs a Node.js server rather than a plain static file host, because `next start` handles image optimization and the redirects in `next.config.ts`.

### Deploy from GitHub with Vercel

1. Push this repository to GitHub. `.gitignore` already excludes `node_modules/`, `.next/`, `tsconfig.tsbuildinfo`, `next-env.d.ts` and every `.env*` file except `.env.example`.
2. In Vercel, choose **Add New → Project** and import the GitHub repository. Vercel detects Next.js automatically, runs `npm ci` and `npm run build`, and uses the Node version pinned in `.nvmrc` (Node 22, also declared in `engines`).
3. Add `NEXT_PUBLIC_SITE_URL` set to the production origin (for example `https://your-domain.com`) under **Project Settings → Environment Variables**, then redeploy so canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and JSON-LD use it.
4. Every push to `main` produces a production deployment and pull requests get preview URLs. The workflow in `.github/workflows/ci.yml` runs lint, type-check and build on every push and pull request.

### Any Node.js host

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://your-domain.com`).
2. `npm ci && npm run build`
3. `npm run start` (defaults to port 3000).
4. If your host runs `next start` behind a proxy, make sure image optimization is enabled, since all photography is served through `next/image`.
5. The `/concepts/editorial` → `/` redirect, the earlier-brand route redirects and the `/reservations`, `/bookings`, `/events` booking synonyms are defined in `next.config.ts` and handled by the Next.js server.
6. The booking demo needs no server configuration or database. If you later connect a real reservation service, set its credentials server-side and revise the privacy note and on-page demo disclosure.

> [!NOTE]
> GitHub Pages only serves static files and cannot run `next start`, so use Vercel or another Node.js host. The demo works with no environment variables at all; `NEXT_PUBLIC_SITE_URL` is only needed to point metadata at a real domain.

## Scope and known limits

- **Fictional content.** Alder House, its menu items, prices, rooms, tables, opening hours, occasions copy and contact details are illustrative. No real venue, client names, testimonials or booking statistics are presented; menu descriptions are written qualitatively on purpose. Abhra Works is credited as the agency behind the showcase, and all real enquiry CTAs point to `hello@abhraworks.studio`.
- **Booking is a browser-only demonstration.** Availability is deterministic/simulated, bookings live in `localStorage` (`alderhouse.bookings.v1`) and are per-browser/device, nothing is emailed or sent, no payment is processed, and clearing site data removes saved bookings. The `.ics` file is generated locally from the saved booking.
- **Concepts 02–04 are single-page demos.** They link to the flagship menu pages, occasion anchors and `/book` rather than duplicating the multi-page booking flow and content. Only the flagship concept implements `/book`, `/menu`, `/menu/[slug]`, `/occasions`, `/house`, `/contact` and `/privacy`.
- **No CMS or database.** All copy lives in TypeScript/TSX files; edits require a rebuild.
- **Contact form is a handoff, not a sender.** It relies on the visitor's device having a default email client for the automatic `mailto:` opening. If the mail app does not open, the status panel offers a manual reopen link, a copyable plain-text message, and the direct email address. If you need reliable in-site submission, connect a form backend or service and revise the privacy note.
- **Copyright year is static.** Update `copyrightYear` in `src/lib/site.ts` (kept static to keep prerendered HTML deterministic).
- **Theme.** The flagship chrome is light only, matching the linen / Alder Green / Lamplight Amber direction; each single-page concept defines its own complete colour scheme and does not use the flagship theme. The Late room floor plan is the one deliberately dark panel inside the booking flow.
