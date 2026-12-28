import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/Icons";
import { menuItems } from "@/lib/menu";
import {
  agency,
  agencyMailto,
  capabilityLinks,
  conceptMailtoSubject,
  site,
} from "@/lib/site";
import styles from "./SignalConcept.module.css";

const process = [
  {
    step: "01",
    title: "Choose a table",
    copy: "Pick a party, a date and a sitting — lunch, dinner or a late one on Friday and Saturday.",
  },
  {
    step: "02",
    title: "Pick your seats",
    copy: "Choose your exact table and seats on the floor plan, then add cake, flowers or a toast.",
  },
  {
    step: "03",
    title: "Stay late",
    copy: "Dinner runs into the Late Room until 02:00 on weekends — records, low booths and last orders.",
  },
];

export default function SignalConcept() {
  return (
    <main id="main" tabIndex={-1} className={styles.root}>
      {/* ------------------------------- hero ------------------------------- */}
      <section className={styles.hero} aria-labelledby="signal-title">
        <div className={styles.wrap}>
          <div className={styles.topBar}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${site.name} — Editorial concept home`}
            >
              <span className={styles.brandMark} aria-hidden="true" />
              {site.name}
            </Link>
            <span className={styles.topMeta}>
              Bar, kitchen &amp; late rooms — {site.locationCity}
            </span>
            <span className={`${styles.topMeta} ${styles.topMetaTag}`}>
              02 — Signal
            </span>
          </div>

          <div className={styles.bento}>
            <div className={styles.heroMain}>
              <span className={styles.kicker}>
                Kitchen <span aria-hidden="true">/</span> Bar{" "}
                <span aria-hidden="true">/</span> Late room
              </span>
              <h1 id="signal-title" className={styles.heroTitle}>
                Clear plates,
                <br />
                <span className={styles.heroHighlight}>
                  sharply poured.
                </span>
              </h1>
              <p className={styles.heroLead}>
                {site.name} is a neighbourhood bar and kitchen in Príncipe Real
                &mdash; wood-fired plates, a serious drinks list and a Late Room
                that stays open until 02:00. Eight things we&rsquo;re known
                for, each built around one clear idea.
              </p>
              <div className={styles.heroActions}>
                <a href="#menu" className={styles.btnPrimary}>
                  See the menu
                  <ArrowDown />
                </a>
                <Link href="/book" className={styles.btnGhost}>
                  Book a table
                  <ArrowRight />
                </Link>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <Image
                src="/images/bar-pour.jpg"
                alt="A bartender pouring a cocktail behind the marble bar at Alder House."
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1000px) 92vw, 42vw"
                className={styles.heroImage}
                style={{ objectPosition: "50% 42%" }}
              />
              <span className={styles.heroChip}>
                From the bar — Alder Negroni, €14
              </span>
            </div>

            <div className={styles.statBlue}>
              <span className={styles.statNum}>08</span>
              <span className={styles.statLabel}>
                Plates &amp; pours on the menu
                <br />
                Kitchen — Bar — Late
              </span>
            </div>

            <div className={styles.statLime}>
              <span className={styles.statLimeTitle}>One house, end to end.</span>
              <ul className={styles.statList}>
                <li>Fire</li>
                <li>Bar</li>
                <li>Late room</li>
              </ul>
            </div>
          </div>

          <div className={styles.factRow}>
            <span>
              {site.locationCity}, {site.locationCountry}{" "}
              <span aria-hidden="true">→</span> Open Tue to Sun
            </span>
            <span>Est. {site.founded}</span>
            <span className={styles.factLive}>
              <span className={styles.liveDot} aria-hidden="true" />
              {site.availability}
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------ the menu ---------------------------- */}
      <section
        className={styles.work}
        id="menu"
        aria-labelledby="signal-work-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.sectionLabel}>
                <span className={styles.labelIndex}>01</span>
                The menu
              </span>
              <h2 id="signal-work-title" className={styles.sectionTitle}>
                Cooked to be
                <br />
                remembered.
              </h2>
            </div>
            <div className={styles.sectionAside}>
              <p>
                Three sections &mdash; Kitchen, Bar and Late &mdash; with four
                wood-fired plates, three cocktails and one dessert for the last
                hour. Every one opens its own page with story, method and what
                to order with it.
              </p>
              <Link href="/menu" className={styles.textLink}>
                All plates &amp; pours
                <ArrowUpRight />
              </Link>
            </div>
          </div>

          <ul className={styles.workGrid}>
            {menuItems.map((item) => (
              <li key={item.slug}>
                <Link href={`/menu/${item.slug}`} className={styles.workCard}>
                  <div className={styles.workImage}>
                    <Image
                      src={item.cover}
                      alt={item.coverAlt}
                      fill
                      sizes="(max-width: 760px) 92vw, 44vw"
                      className={styles.workImg}
                      style={{ objectPosition: item.coverPosition }}
                    />
                    <span className={styles.workYear}>{item.price}</span>
                  </div>
                  <div className={styles.workBody}>
                    <div className={styles.workTop}>
                      <span className={styles.workIndex}>{item.index}</span>
                      <h3 className={styles.workTitle}>{item.name}</h3>
                      <span className={styles.workArrow} aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </div>
                    <p className={styles.workTagline}>{item.tagline}</p>
                    <p className={styles.workMeta}>
                      {item.category} — {item.course}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------------------- occasions ----------------------------- */}
      <section
        className={styles.services}
        id="occasions"
        aria-labelledby="signal-services-title"
      >
        <div className={styles.wrap}>
          <div className={styles.servicesHead}>
            <div>
              <span className={styles.servicesLabel}>
                <span className={styles.labelLime}>02</span>
                Occasions &amp; hire
              </span>
              <h2 id="signal-services-title" className={styles.servicesTitle}>
                Everything a celebration
                <br />
                needs, under one roof.
              </h2>
            </div>
            <p className={styles.servicesLead}>
              Birthdays, anniversaries, business dinners and big nights
              aren&rsquo;t separate departments here. They&rsquo;re one
              continuous evening &mdash; from the first toast at the table to
              the last record in the Late Room.
            </p>
          </div>

          <ol className={styles.serviceList}>
            {capabilityLinks.map((capability, index) => (
              <li key={capability.id}>
                <Link
                  href={`/occasions#${capability.id}`}
                  className={styles.serviceRow}
                >
                  <span className={styles.serviceNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.serviceName}>
                    {capability.label}
                  </span>
                  <span className={styles.serviceDesc}>
                    {capability.blurb}
                  </span>
                  <span className={styles.serviceArrow} aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <ol className={styles.process}>
            {process.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------ the house --------------------------- */}
      <section
        className={styles.studio}
        id="house"
        aria-labelledby="signal-studio-title"
      >
        <div className={`${styles.wrap} ${styles.studioGrid}`}>
          <div className={styles.studioMedia}>
            <Image
              src="/images/house-kitchen.jpg"
              alt="A chef finishing plates at the pass of the open kitchen at Alder House under warm lamps."
              fill
              sizes="(max-width: 1000px) 92vw, 44vw"
              className={styles.studioImage}
            />
            <span className={styles.studioCaption}>
              The open kitchen, before service — {site.locationCity}
            </span>
          </div>

          <div className={styles.studioCopy}>
            <span className={styles.sectionLabel}>
              <span className={styles.labelIndex}>03</span>
              The house
            </span>
            <h2 id="signal-studio-title" className={styles.sectionTitle}>
              Small house.
              <br />
              Clear point of view.
            </h2>
            <p className={styles.studioLead}>
              {site.name} is a neighbourhood bar and kitchen built for long
              dinners and slow last drinks. One wood-fired kitchen, one long
              marble bar and four rooms &mdash; including a terrace and a Late
              Room that stays open until 02:00 on Fridays and Saturdays.
            </p>
            <p className={styles.studioBody}>
              The menu moves with the market and the fire is lit around five
              every afternoon. The people who greet you at the door are the
              same ones choosing the fish, stirring the Negroni and picking the
              record for the Late Room &mdash; close to every detail that makes
              an evening feel finished.
            </p>

            <dl className={styles.studioFacts}>
              <div>
                <dt>Founded</dt>
                <dd>{site.founded}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  {site.locationCity}, {site.locationCountryCode}
                </dd>
              </div>
              <div>
                <dt>Rooms</dt>
                <dd>Four &amp; terrace</dd>
              </div>
              <div>
                <dt>Open</dt>
                <dd>Tuesday &ndash; Sunday</dd>
              </div>
            </dl>

            <div className={styles.studioActions}>
              <Link href="/house" className={styles.btnGhostDark}>
                More about the house
                <ArrowUpRight />
              </Link>
              <Link href="/concepts" className={styles.textLink}>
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
        aria-labelledby="signal-contact-title"
      >
        <div className={styles.wrap}>
          <div className={styles.contactPanel}>
            <div className={styles.contactMain}>
              <span className={styles.contactLabel}>
                Start a conversation
              </span>
              <h2 id="signal-contact-title" className={styles.contactTitle}>
                Have a night worth planning?
              </h2>
              <p className={styles.contactText}>
                This is a live design concept made for {site.name}, a fictional
                bar and kitchen. If you&rsquo;d like a website that thinks this
                clearly about your venue and its bookings, talk to the studio
                behind it.
              </p>
            </div>
            <div className={styles.contactActions}>
              <a
                href={agencyMailto(conceptMailtoSubject("Signal"))}
                className={styles.btnLime}
              >
                Commission via {agency.name}
                <ArrowUpRight />
              </a>
              <Link href="/concepts" className={styles.btnOutlineLight}>
                All four concepts
                <ArrowRight />
              </Link>
            </div>
            <p className={styles.contactFine}>
              Concept 02 — Signal · Designed &amp; built by {agency.name} ·{" "}
              {site.name} is a fictional demo brand
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------- footer ----------------------------- */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.footerGrid}>
            <div>
              <span className={styles.brand}>
                <span className={styles.brandMark} aria-hidden="true" />
                {site.name}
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
                    href={agencyMailto(conceptMailtoSubject("Signal"))}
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
                02 — Signal was designed and built by {agency.name} as a
                showcase of the studio&rsquo;s design directions.
              </p>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              &copy; {site.copyrightYear} {site.name} — demo brand
            </span>
            <span>02 / 04 — Signal</span>
            <a href="#top">Back to top &uarr;</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
