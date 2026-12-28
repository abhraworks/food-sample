import type { Metadata } from "next";
import Link from "next/link";
import ConceptPreview from "@/components/ConceptPreview";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Spark } from "@/components/Icons";
import {
  agency,
  agencyMailto,
  concepts,
  defaultAgencySubject,
  site,
  socialMetadata,
} from "@/lib/site";
import styles from "./concepts.module.css";

const description =
  "Four design directions for the same fictional bar and kitchen — Editorial, Signal, Nocturne and Poster. Built for restaurants, bars, pubs and late rooms, with a working table-and-seat booking flow. Compare them live, then commission Abhra Works.";

export const metadata: Metadata = {
  title: "Design Concepts",
  description,
  alternates: {
    canonical: "/concepts",
  },
  ...socialMetadata({
    title: "Design Concepts",
    description:
      "Four design directions for one bar and kitchen: Editorial, Signal, Nocturne and Poster — for restaurants, bars, pubs and nightclubs. Compare them live, then talk to Abhra Works.",
    path: "/concepts",
  }),
};

export default function ConceptsPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Design directions
            </span>
            <span className={styles.heroTopNote}>
              Four concepts &mdash; one demo house
            </span>
          </div>

          <div className={styles.heroGrid}>
            <Reveal as="h1" className={styles.heroTitle}>
              Same house,
              <br />
              <span className={styles.heroItalic}>told four ways.</span>
            </Reveal>

            <Reveal className={styles.heroAside} delay={110}>
              <p className={styles.heroLead}>
                One fictional bar and kitchen, eight plates and pours, a
                working table-and-seat booking flow &mdash; dressed in four
                very different design languages. Open each live concept, notice
                which one feels like your venue, then tell {agency.name}.
              </p>
              <nav aria-label="Jump to a concept">
                <ul className={styles.heroLegend}>
                  {concepts.map((concept) => (
                    <li key={concept.slug}>
                      <a
                        href={`#${concept.slug}`}
                        className={styles.legendLink}
                      >
                        <span>{concept.index}</span>
                        {concept.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          </div>

          <Reveal className={styles.demoNote} delay={160}>
            <p>
              <strong>{site.name} is a fictional demo brand.</strong> Every
              concept on this page was designed and built by{" "}
              <strong>{agency.name}</strong> to show what your own restaurant,
              bar, pub or late-night venue could look like.
            </p>
            <a
              href={agencyMailto(defaultAgencySubject)}
              className={styles.demoNoteLink}
            >
              Talk to {agency.name}
              <ArrowUpRight />
            </a>
          </Reveal>
        </div>
      </header>

      <div className={styles.list}>
        {concepts.map((concept, index) => (
          <article
            key={concept.slug}
            id={concept.slug}
            className={`${styles.concept} ${
              index % 2 === 1 ? styles.conceptAlt : ""
            }`}
            aria-labelledby={`concept-${concept.slug}`}
          >
            <div className="container">
              <div className={styles.conceptInner}>
                <div className={styles.conceptMedia}>
                  <Reveal variant="mask" className={styles.previewFrame}>
                    <ConceptPreview slug={concept.slug} />
                  </Reveal>
                  <div className={styles.previewCaption}>
                    <span>
                      Concept {concept.index} &mdash;{" "}
                      <strong>{concept.name}</strong>
                    </span>
                    <span>
                      {concept.slug === "editorial"
                        ? "Full multi-page site"
                        : "Live one-page concept"}
                    </span>
                  </div>
                </div>

                <div className={styles.conceptBody}>
                  <Reveal className={styles.conceptTop}>
                    <span className={styles.conceptIndex}>
                      {concept.index} / 04
                    </span>
                    <span className={styles.conceptMood}>
                      {concept.mood}
                    </span>
                  </Reveal>

                  <Reveal
                    as="h2"
                    id={`concept-${concept.slug}`}
                    className={styles.conceptName}
                    delay={60}
                  >
                    {concept.name}
                  </Reveal>

                  <Reveal as="p" className={styles.conceptDesc} delay={100}>
                    {concept.description}
                  </Reveal>

                  <Reveal className={styles.facts} delay={150}>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>Best for</span>
                      <p>{concept.bestFor}</p>
                    </div>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>Typography</span>
                      <p>{concept.typography}</p>
                    </div>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>Palette</span>
                      <ul
                        className={styles.palette}
                        aria-label={`${concept.name} colour palette`}
                      >
                        {concept.palette.map((color) => (
                          <li key={color} className={styles.paletteItem}>
                            <span
                              className={styles.paletteChip}
                              style={{ backgroundColor: color }}
                              aria-hidden="true"
                            />
                            <span className={styles.paletteHex}>
                              {color.toUpperCase()}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>Traits</span>
                      <ul className={styles.traits}>
                        {concept.traits.map((trait) => (
                          <li key={trait} className={styles.trait}>
                            {trait}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal className={styles.conceptActions} delay={200}>
                    <Link
                      href={concept.href}
                      className={`pill pill--solid ${styles.conceptCta}`}
                    >
                      {concept.ctaLabel}
                      <ArrowUpRight />
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <Spark className={styles.closingSpark} />
        <div className="container">
          <Reveal className={styles.closingInner}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Can&rsquo;t decide?
              </span>
              <h2 id="closing-heading" className={styles.closingTitle}>
                Picking a direction is
                <br />
                <span className={styles.closingItalic}>
                  easier together.
                </span>
              </h2>
              <p className={styles.closingText}>
                Tell {agency.name} which concepts caught your eye &mdash; or
                what feels missing &mdash; and we&rsquo;ll shape a direction
                around your brand, not just pick from a list. You&rsquo;ll get
                a real person, a straightforward opinion and a clear next step.
              </p>
            </div>

            <div className={styles.closingActions}>
              <a
                href={agencyMailto(defaultAgencySubject)}
                className="pill pill--solid"
              >
                Talk to {agency.name}
                <ArrowUpRight />
              </a>
              <a
                href={`mailto:${agency.email}`}
                className={styles.closingEmail}
              >
                {agency.email}
              </a>
              <p className={styles.closingNote}>
                {site.name} is a fictional demo brand. These four concepts are
                a showcase designed and built by {agency.name}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
