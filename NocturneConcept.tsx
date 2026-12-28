import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { featuredMenuItems, menuItems } from "@/lib/menu";
import {
  agency,
  agencyMailto,
  capabilityLinks,
  conceptMailtoSubject,
  site,
} from "@/lib/site";
import styles from "./NocturneConcept.module.css";

const feature = featuredMenuItems[0];
const trio = featuredMenuItems.slice(1, 4);
const credits = menuItems.filter((item) => !item.featured);

const disciplines = [
  "Wood-fired kitchen",
  "Signature cocktails",
  "Late room",
  "Terrace",
  "Private hire",
];

export default function NocturneConcept() {
  return (
    <main id="main" tabIndex={-1} className={styles.root}>
      {/* ------------------------------- hero ------------------------------- */}
      <section className={styles.hero} aria-labelledby="nocturne-title">
        <div className={styles.glowA} aria-hidden="true" />
        <div className={styles.glowB} aria-hidden="true" />
        <div className={styles.moon} aria-hidden="true" />

        <div className={styles.wrap}>
          <div className={styles.topBar}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${site.name} — Editorial concept home`}
            >
              {site.logoFirst} <em>{site.logoSecond}</em>
            </Link>
            <span className={styles.topTag}>03 — Nocturne</span>
            <span className={styles.topMeta}>
              {site.locationCity} · Est. {site.founded}
            </span>
          </div>

          <div className={styles.heroInner}>
            <span className={styles.kicker}>
              Bar, kitchen &amp; late rooms — Príncipe Real, Lisbon
            </span>
            <h1 id="nocturne-title" className={styles.heroTitle}>
              Made for the
              <br />
              <em>afterglow.</em>
            </h1>
            <p className={styles.heroLead}>
              We cook over fire, pour with care and keep the lights low long
              after the plates are cleared &mdash; wood-fired plates, slow
              cocktails and a Late Room that stays open until 02:00.
            </p>
            <div className={styles.heroActions}>
              <a href="#menu" className={styles.btnGold}>
                Explore the menu
                <ArrowRight />
              </a>
              <Link href="/book" className={styles.btnGhost}>
                Book a table
                <ArrowRight />
              </Link>
            </div>
          </div>

          <div className={styles.heroFoot}>
            <a href="#menu" className={styles.scrollCue}>
              <span className={styles.scrollLine} aria-hidden="true" />
              Scroll to explore
            </a>
            <span className={styles.coords}>{site.coordinates}</span>
            <span className={styles.avail}>
              <span className={styles.availDot} aria-hidden="true" />
              {site.availability}
            </span>
          </div>
        </div>
      </section>

      <div className={styles.strip}>
        <div className={styles.wrap}>
          <ul className={styles.stripList}>
            {disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* ------------------------------ the menu ---------------------------- */}
      <section
        className={styles.work}
        id="menu"
        aria-labelledby="nocturne-work-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>01 — The menu</span>
              <h2 id="nocturne-work-title" className={styles.sectionTitle}>
                Plates &amp; pours that <em>linger.</em>
              </h2>
            </div>
            <p className={styles.sectionAside}>
              A few things we&rsquo;re especially proud of &mdash; each one built
              slowly, with care, to feel like nowhere else. Every dish and drink
              opens its own page.
            </p>
          </div>

          <article className={styles.feature}>
            <Link
              href={`/menu/${feature.slug}`}
              className={styles.featureMedia}
              aria-label={`Featured — ${feature.index} / ${feature.price}: discover ${feature.name}`}
            >
              <Image
                src={feature.cover}
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 960px) 92vw, 56vw"
                className={styles.featureImg}
                style={{ objectPosition: feature.coverPosition }}
              />
              <span className={styles.featureShade} aria-hidden="true" />
              <span className={styles.featureBadge}>
                Featured — {feature.index} / {feature.price}
              </span>
            </Link>

            <div className={styles.featureBody}>
              <span className={styles.featureMeta}>
                {feature.category} · {feature.course} · {feature.price}
              </span>
              <h3 className={styles.featureTitle}>{feature.name}</h3>
              <p className={styles.featureTagline}>{feature.tagline}</p>
              <p className={styles.featureCopy}>{feature.summary}</p>
              <Link
                href={`/menu/${feature.slug}`}
                className={styles.textLink}
              >
                Discover {feature.name}
                <ArrowUpRight />
              </Link>
            </div>
          </article>

          <ul className={styles.trio}>
            {trio.map((item) => (
              <li key={item.slug}>
                <Link href={`/menu/${item.slug}`} className={styles.trioCard}>
                  <div className={styles.trioMedia}>
                    <Image
                      src={item.cover}
                      alt=""
                      fill
                      sizes="(max-width: 860px) 92vw, 30vw"
                      className={styles.trioImg}
                      style={{ objectPosition: item.coverPosition }}
                    />
                    <span className={styles.trioShade} aria-hidden="true" />
                    <span className={styles.trioIndex}>{item.index}</span>
                  </div>
                  <div className={styles.trioBody}>
                    <span className={styles.trioMeta}>
                      {item.category} — {item.price}
                    </span>
                    <h3 className={styles.trioTitle}>{item.name}</h3>
                    <p className={styles.trioTagline}>{item.tagline}</p>
                    <span className={styles.trioLink}>
                      View dish
                      <ArrowUpRight />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.creditsRow}>
            <span className={styles.creditsLabel}>Also on the menu</span>
            <ul className={styles.creditsList}>
              {credits.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/menu/${item.slug}`}
                    className={styles.creditLink}
                  >
                    <span className={styles.creditIndex}>{item.index}</span>
                    {item.name}
                    <span className={styles.creditYear}>{item.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/menu" className={styles.textLink}>
              All plates &amp; pours
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------ the house --------------------------- */}
      <section
        className={styles.statement}
        id="house"
        aria-labelledby="nocturne-studio-title"
      >
        <div className={styles.wrap}>
          <div className={styles.statementInner}>
            <span className={styles.eyebrowCentered}>02 — The house</span>
            <h2 id="nocturne-studio-title" className={styles.statementTitle}>
              The best houses don&rsquo;t shout.
              <br />
              They <em>glow.</em>
            </h2>
            <p className={styles.statementCopy}>
              {site.name} is a small, independent bar and kitchen of cooks,
              bartenders and hosts. We believe the best evenings come from
              fewer opinions, deeper listening and an unreasonable care for the
              details &mdash; so we stay close to every plate, every pour and
              every record, from the first prep to the last round.
            </p>
            <Link href="/house" className={styles.btnGhost}>
              Meet the house
              <ArrowUpRight />
            </Link>
          </div>

          <div className={styles.banner}>
            <Image
              src="/images/late-room.jpg"
              alt="Low amber light over velvet booths, a small bar and a record player in the Late Room at Alder House."
              fill
              sizes="(max-width: 1400px) 92vw, 1240px"
              className={styles.bannerImg}
            />
            <span className={styles.bannerShade} aria-hidden="true" />
            <div className={styles.bannerCaption}>
              <span>The Late Room, after ten</span>
              <span>
                {site.locationCity} — {site.coordinates}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- occasions ---------------------------- */}
      <section
        className={styles.services}
        id="occasions"
        aria-labelledby="nocturne-services-title"
      >
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>03 — Occasions</span>
              <h2
                id="nocturne-services-title"
                className={styles.sectionTitle}
              >
                An eye for the <em>occasion.</em>
              </h2>
            </div>
            <p className={styles.sectionAside}>
              Birthdays, anniversaries, business dinners and big nights
              aren&rsquo;t separate steps here. They&rsquo;re one continuous
              evening &mdash; from the first question to the final record.
            </p>
          </div>

          <ul className={styles.serviceGrid}>
            {capabilityLinks.map((capability, index) => (
              <li
                key={capability.id}
                className={
                  index < 2 ? styles.serviceWide : styles.serviceNarrow
                }
              >
                <Link
                  href={`/occasions#${capability.id}`}
                  className={styles.serviceCard}
                >
                  <span className={styles.serviceNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.serviceName}>{capability.label}</h3>
                  <p className={styles.serviceDesc}>{capability.blurb}</p>
                  <span className={styles.serviceLink}>
                    Explore
                    <ArrowUpRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------- contact ---------------------------- */}
      <section
        className={styles.contact}
        id="contact"
        aria-labelledby="nocturne-contact-title"
      >
        <div className={styles.wrap}>
          <div className={styles.contactPanel}>
            <span className={styles.contactLabel}>04 — Begin</span>
            <h2 id="nocturne-contact-title" className={styles.contactTitle}>
              Shall we make something <em>unforgettable?</em>
            </h2>
            <p className={styles.contactText}>
              This is a live design concept made for {site.name}, a fictional
              bar and kitchen. If you&rsquo;d like a website that feels this
              cinematic for your own venue, talk to the studio behind it.
            </p>
            <div className={styles.contactActions}>
              <a
                href={agencyMailto(conceptMailtoSubject("Nocturne"))}
                className={styles.btnDark}
              >
                Commission via {agency.name}
                <ArrowUpRight />
              </a>
              <Link href="/concepts" className={styles.btnDarkOutline}>
                All four concepts
                <ArrowRight />
              </Link>
            </div>
            <p className={styles.contactFine}>
              Concept 03 — Nocturne · Designed &amp; built by {agency.name} ·{" "}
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
              <span className={styles.footerBrand}>
                {site.logoFirst} <em>{site.logoSecond}</em>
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
                    href={agencyMailto(conceptMailtoSubject("Nocturne"))}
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
                03 — Nocturne was designed and built by {agency.name} as a
                showcase of the studio&rsquo;s design directions.
              </p>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              &copy; {site.copyrightYear} {site.name} — demo brand
            </span>
            <span>03 / 04 — Nocturne</span>
            <a href="#top">Back to top &uarr;</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
