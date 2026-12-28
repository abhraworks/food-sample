import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/Icons";
import { featuredMenuItems, menuItems } from "@/lib/menu";
import {
  agency,
  agencyMailto,
  capabilityLinks,
  conceptMailtoSubject,
  site,
} from "@/lib/site";
import styles from "./PosterConcept.module.css";

const featured = featuredMenuItems;
const others = menuItems.filter((item) => !item.featured);

const tickerItems = [
  "Wood-fired plates",
  "Signature cocktails",
  "Late room",
  "Terrace",
  "Private hire",
];

const facts = [
  { value: "08", label: "plates & pours", tone: styles.factButter },
  { value: "2016", label: "on the street since", tone: styles.factTomato },
  { value: "Lisbon", label: "home base, PT", tone: styles.factBlue },
  { value: "02:00", label: "Late Room, Fri & Sat", tone: styles.factInk },
];

export default function PosterConcept() {
  return (
    <main id="main" tabIndex={-1} className={styles.root}>
      {/* ------------------------------- hero ------------------------------- */}
      <section className={styles.hero} aria-labelledby="poster-title">
        <div className={styles.wrap}>
          <div className={styles.topBar}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${site.name} — Editorial concept home`}
            >
              {site.logoFirst}
              <span className={styles.brandStar} aria-hidden="true">
                ★
              </span>
              {site.logoSecond}
            </Link>
            <span className={styles.topTag}>04 — Poster</span>
            <span className={styles.topMeta}>
              {site.locationCity}, {site.locationCountryCode} — Est.{" "}
              {site.founded}
            </span>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.burst} aria-hidden="true" />

            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                Bar, kitchen &amp; late rooms — no wallflowers
              </span>
              <h1 id="poster-title" className={styles.heroTitle}>
                <span className={styles.titleLine}>Small</span>
                <span className={styles.titleLine}>House.</span>
                <span className={styles.titleLine}>
                  <span className={styles.titleLoud}>Loud</span>{" "}
                  <span className={styles.titleBlue}>flavour.</span>
                </span>
              </h1>
            </div>

            <aside className={styles.heroSide}>
              <span className={styles.sticker} aria-hidden="true">
                <span>Est. 2016</span>
                <span className={styles.stickerStar}>★</span>
                <span>Lisbon → 02:00</span>
              </span>
              <p className={styles.heroLead}>
                We&rsquo;re {site.name} &mdash; a neighbourhood bar and kitchen
                cooking over fire, pouring proper drinks and keeping the Late
                Room open until 02:00 on weekends.
              </p>
              <div className={styles.heroActions}>
                <a href="#menu" className={styles.btnInk}>
                  See the menu
                  <ArrowDown />
                </a>
                <Link href="/book" className={styles.btnLine}>
                  Book a table
                  <ArrowRight />
                </Link>
              </div>
            </aside>
          </div>

          <div className={styles.heroFoot}>
            <span className={styles.heroFootChip}>Wood-fired kitchen</span>
            <span className={styles.heroFootChip}>Cocktails</span>
            <span className={styles.heroFootChip}>Late room</span>
            <span className={styles.heroFootNote}>
              Príncipe Real, Lisbon <span aria-hidden="true">→</span> Open late
              Fri &amp; Sat
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------- ticker ------------------------------ */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((group) => (
            <div key={group} className={styles.tickerGroup}>
              {tickerItems.map((item) => (
                <span key={item} className={styles.tickerItem}>
                  {item}
                  <span className={styles.tickerStar}>★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------ the menu ---------------------------- */}
      <section
        className={styles.work}
        id="menu"
        aria-labelledby="poster-work-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.tag}>01 — The menu</span>
              <h2 id="poster-work-title" className={styles.sectionTitle}>
                Plates &amp; pours that refuse to
                <br />
                <span className={styles.wordBlock}>blend in.</span>
              </h2>
            </div>
            <p className={styles.sectionAside}>
              Four favourites from the kitchen and bar &mdash; and four more
              where those came from. Every one opens its own page with story,
              method and what to order with it.
            </p>
          </div>

          <ul className={styles.workGrid}>
            {featured.map((item, index) => (
              <li key={item.slug}>
                <Link
                  href={`/menu/${item.slug}`}
                  className={`${styles.card} ${styles[`cardTheme${index + 1}`]}`}
                >
                  <div className={styles.cardMedia}>
                    <Image
                      src={item.cover}
                      alt={item.coverAlt}
                      fill
                      sizes="(max-width: 860px) 92vw, 44vw"
                      className={styles.cardImg}
                      style={{ objectPosition: item.coverPosition }}
                    />
                    <span className={styles.cardNum}>{item.index}</span>
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardMetaRow}>
                      <span className={styles.cardMeta}>{item.category}</span>
                      <span className={styles.cardMeta}>{item.price}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{item.name}</h3>
                    <p className={styles.cardTagline}>{item.tagline}</p>
                    <div className={styles.cardFoot}>
                      <span className={styles.cardCats}>
                        {item.course} / {item.format}
                      </span>
                      <span className={styles.cardArrow} aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.moreRow}>
            <span className={styles.moreLabel}>Also on the menu</span>
            <ul className={styles.moreList}>
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`/menu/${item.slug}`} className={styles.moreLink}>
                    <span className={styles.moreIndex}>{item.index}</span>
                    {item.name}
                    <ArrowUpRight />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/menu" className={styles.btnInk}>
              All plates &amp; pours
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ----------------------------- occasions ---------------------------- */}
      <section
        className={styles.services}
        id="occasions"
        aria-labelledby="poster-services-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.tag}>02 — Occasions</span>
              <h2 id="poster-services-title" className={styles.sectionTitle}>
                Everything a celebration needs
                <br />
                to{" "}
                <span className={styles.wordBlockBlue}>make noise.</span>
              </h2>
            </div>
            <p className={styles.sectionAside}>
              Birthdays, anniversaries, private hire and big nights &mdash; one
              loud, joined-up evening from the first toast at the table to the
              last record in the Late Room.
            </p>
          </div>

          <ul className={styles.serviceGrid}>
            {capabilityLinks.map((capability, index) => (
              <li
                key={capability.id}
                className={
                  index < 3 ? styles.serviceSmall : styles.serviceLarge
                }
              >
                <Link
                  href={`/occasions#${capability.id}`}
                  className={styles.serviceCard}
                >
                  <div className={styles.serviceTop}>
                    <span className={styles.serviceNum}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.serviceArrow} aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <h3 className={styles.serviceName}>{capability.label}</h3>
                  <p className={styles.serviceDesc}>{capability.blurb}</p>
                  <span className={styles.serviceLink}>See details</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------ the house --------------------------- */}
      <section
        className={styles.studio}
        id="house"
        aria-labelledby="poster-studio-title"
      >
        <div className={`${styles.wrap} ${styles.studioGrid}`}>
          <div className={styles.studioMedia}>
            <Image
              src="/images/house-dining.jpg"
              alt="The main dining room at Alder House, with set tables, wine glasses and pendant lamps glowing over the bar."
              fill
              sizes="(max-width: 900px) 92vw, 46vw"
              className={styles.studioImg}
            />
            <span className={styles.studioBadge}>Since 2016</span>
            <span className={styles.studioSticker} aria-hidden="true">
              Open late ★
            </span>
          </div>

          <div className={styles.studioCopy}>
            <span className={styles.tag}>03 — The house</span>
            <h2 id="poster-studio-title" className={styles.sectionTitle}>
              Small house.
              <br />
              <span className={styles.wordBlock}>No wallflowers.</span>
            </h2>
            <p className={styles.studioLead}>
              {site.name} is a small, independent bar and kitchen of cooks,
              bartenders and hosts who believe a good evening shouldn&rsquo;t
              whisper.
            </p>
            <p className={styles.studioBody}>
              We cook over fire, pour proper drinks and keep the Late Room open
              until 02:00 on Fridays and Saturdays. Honest plates, patient
              cocktails, no hand-offs &mdash; and a room we&rsquo;d happily
              spend every night in.
            </p>

            <ul className={styles.studioFacts}>
              {facts.map((fact) => (
                <li key={fact.label} className={fact.tone}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>

            <div className={styles.studioActions}>
              <Link href="/house" className={styles.btnInk}>
                Meet the house
                <ArrowUpRight />
              </Link>
              <Link href="/concepts" className={styles.btnLine}>
                All four concepts
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- contact ---------------------------- */}
      <section
        className={styles.contact}
        id="contact"
        aria-labelledby="poster-contact-title"
      >
        <span className={styles.contactStar} aria-hidden="true">
          ★
        </span>
        <div className={styles.wrap}>
          <span className={styles.contactTag}>04 — Let&rsquo;s talk</span>
          <h2 id="poster-contact-title" className={styles.contactTitle}>
            Got a night in mind?
            <br />
            Let&rsquo;s make it
            <br />
            <span className={styles.contactBlock}>impossible</span> to forget.
          </h2>

          <div className={styles.contactBottom}>
            <p className={styles.contactText}>
              This is a live design concept made for {site.name}, a fictional
              bar and kitchen. Want a website with this much personality for
              your venue? Talk to the studio behind it.
            </p>
            <div className={styles.contactActions}>
              <a
                href={agencyMailto(conceptMailtoSubject("Poster"))}
                className={styles.btnButter}
              >
                Commission via {agency.name}
                <ArrowUpRight />
              </a>
              <Link href="/concepts" className={styles.btnOutlineInk}>
                All four concepts
                <ArrowRight />
              </Link>
            </div>
          </div>

          <p className={styles.contactFine}>
            Concept 04 — Poster · Designed &amp; built by {agency.name} ·{" "}
            {site.name} is a fictional demo brand
          </p>
        </div>
      </section>

      {/* ------------------------------- footer ----------------------------- */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.footerGrid}>
            <div>
              <span className={styles.footerBrand}>
                {site.logoFirst}
                <span className={styles.footerStar} aria-hidden="true">
                  ★
                </span>
                {site.logoSecond}
              </span>
              <p className={styles.footerTagline}>
                Bar, kitchen &amp; late rooms — {site.locationLine}.
              </p>
            </div>

            <nav aria-label="Concept links">
              <span className={styles.footerLabel}>Explore</span>
              <ul className={styles.footerLinks}>
                <li>
                  <Link href="/concepts" className={styles.footerLink}>
                    All four concepts
                    <ArrowUpRight />
                  </Link>
                </li>
                <li>
                  <Link href="/" className={styles.footerLink}>
                    Editorial concept — full site
                    <ArrowUpRight />
                  </Link>
                </li>
                <li>
                  <a
                    href={agencyMailto(conceptMailtoSubject("Poster"))}
                    className={styles.footerLink}
                  >
                    Talk to {agency.name}
                    <ArrowUpRight />
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <span className={styles.footerLabel}>A note on this demo</span>
              <p className={styles.footerNote}>
                <strong>{site.name} is a fictional demo brand.</strong> Concept
                04 — Poster was designed and built by {agency.name} as a
                showcase of the studio&rsquo;s design directions.
              </p>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              &copy; {site.copyrightYear} {site.name} — demo brand
            </span>
            <span>04 / 04 — Poster</span>
            <a href="#top">Back to top &uarr;</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
