import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ConceptPreview from "@/components/ConceptPreview";
import QuickBooking from "./QuickBooking";
import Reveal from "@/components/Reveal";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Marquee,
  Spark,
} from "@/components/Icons";
import { featuredMenuItems } from "@/lib/menu";
import { capabilityLinks, concepts, site } from "@/lib/site";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — ${site.tagline}`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
};

const shapeClass = {
  portrait: styles.shapePortrait,
  landscape: styles.shapeLandscape,
  square: styles.shapeSquare,
} as const;

const homeMenu = featuredMenuItems.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroTop}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Bar, kitchen &amp; late rooms
            </p>
            <p className={styles.heroTopNote}>
              Lunch <span aria-hidden="true">·</span> Dinner{" "}
              <span aria-hidden="true">·</span> Late
            </p>
            <p className={styles.heroTopNote}>
              {site.locationLine}{" "}
              <span aria-hidden="true">→</span> Open Tue&ndash;Sun
            </p>
          </div>

          <h1
            id="hero-title"
            className={styles.heroTitle}
            aria-label="Come for dinner. Stay for the night."
          >
            <span className={styles.heroLine} aria-hidden="true">
              <span className={styles.heroLineInner}>
                Come for <em>dinner.</em>
              </span>
            </span>
            <span className={styles.heroLine} aria-hidden="true">
              <span className={styles.heroLineInner}>
                <em className={styles.heroBrands}>Stay</em> for the night.
              </span>
            </span>
          </h1>

          <div className={styles.heroBody}>
            <div className={styles.heroIntro}>
              <p className={styles.heroLead}>
                <span className={styles.heroLeadStrong}>{site.name}</span> is
                a neighbourhood bar and kitchen in Príncipe Real &mdash;
                wood-fired plates, a serious drinks list and three rooms that
                carry on late. Book a table, pick your seats and tell us
                what you&rsquo;re celebrating.
              </p>
              <div className={styles.heroActions}>
                <Link href="/book" className="pill pill--solid">
                  Book a table
                  <ArrowUpRight />
                </Link>
                <Link href="/menu" className="arrow-link">
                  Explore the menu
                  <ArrowRight />
                </Link>
              </div>

              <QuickBooking />
            </div>

            <div className={styles.heroFeature}>
              <div className={styles.heroImageWrap}>
                <Link
                  href="/house"
                  className={styles.heroImageLink}
                  data-cursor="Inside the house"
                  aria-label="See inside Alder House"
                >
                  <div className={styles.heroImageClip}>
                    <Image
                      src="/images/hero.jpg"
                      alt="The long marble bar at Alder House, lined with stools and glowing pendant lights, with bottles shelved behind it."
                      fill
                      preload
                      fetchPriority="high"
                      sizes="(max-width: 900px) 92vw, (max-width: 1400px) 40vw, 560px"
                      className={styles.heroImage}
                      style={{ objectPosition: "50% 52%" }}
                    />
                  </div>
                </Link>

                <div className={styles.heroBadge} aria-hidden="true">
                  <svg viewBox="0 0 200 200" className={styles.badgeRing}>
                    <defs>
                      <path
                        id="badge-circle"
                        d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
                      />
                    </defs>
                    <text>
                      <textPath href="#badge-circle" startOffset="0">
                        {site.logoFirst.toUpperCase()}{" "}
                        {site.logoSecond.toUpperCase()} • BAR &amp; KITCHEN •
                        EST. {site.founded} •
                      </textPath>
                    </text>
                  </svg>
                  <span className={styles.badgeCenter}>
                    <Spark />
                  </span>
                </div>

                <div className={styles.heroCaption}>
                  <span className={styles.heroCaptionLabel}>The long bar</span>
                  <span className={styles.heroCaptionName}>
                    Rua da Rosa, Príncipe Real
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroFooter}>
            <a href="#menu" className={styles.scrollCue}>
              <span className={styles.scrollIcon} aria-hidden="true">
                <ArrowDown />
              </span>
              <span>Scroll to explore</span>
            </a>
            <p className={styles.heroFooterNote}>
              Walk-ins at the bar &middot; Best to book for dinner
            </p>
          </div>
        </div>
      </section>

      <Marquee
        label="What Alder House is known for"
        items={[
          "Wood-fired kitchen",
          "Signature cocktails",
          "Late room until 02:00",
          "Terrace & private hire",
          "Birthdays & big nights",
        ]}
      />

      <section
        className={styles.collectionSection}
        id="menu"
        aria-labelledby="menu-heading"
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  01 &mdash; From the kitchen &amp; bar
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="menu-heading"
                className={styles.sectionTitle}
                delay={70}
              >
                A short menu,
                <br />
                <span className={styles.titleItalic}>
                  cooked over fire.
                </span>
              </Reveal>
            </div>
            <Reveal className={styles.sectionAside} delay={140}>
              <p>
                Eight things we&rsquo;re known for &mdash; four from the
                wood-fired kitchen, three from the bar and one for the last
                hour of the night. Menus move with the market, and allergies
                are never a problem to ask about.
              </p>
              <Link href="/menu" className="arrow-link">
                Explore the full menu
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <div className={styles.collectionGrid}>
            {homeMenu.map((item, index) => (
              <Reveal
                key={item.slug}
                className={`${styles.collectionItem} ${styles[`collectionItem${index + 1}`]}`}
                delay={index % 2 === 0 ? 0 : 90}
              >
                <Link
                  href={`/menu/${item.slug}`}
                  className={styles.collectionCard}
                  data-cursor="See the dish"
                >
                  <div
                    className={`${styles.collectionImage} ${shapeClass[item.coverShape]}`}
                  >
                    <Image
                      src={item.cover}
                      alt=""
                      fill
                      sizes="(max-width: 800px) 92vw, (max-width: 1200px) 55vw, 58vw"
                      className={styles.collectionCoverImage}
                      style={{ objectPosition: item.coverPosition }}
                    />
                    <span className={styles.collectionTag}>{item.price}</span>
                    <span className={styles.collectionArrow} aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>

                  <div className={styles.collectionMeta}>
                    <div className={styles.collectionMetaLeft}>
                      <span className={styles.collectionIndex}>
                        {item.index}
                      </span>
                      <h3 className={styles.collectionTitle}>{item.name}</h3>
                    </div>
                    <div className={styles.collectionMetaRight}>
                      <span>{item.course}</span>
                      <span>{item.format}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.manifesto}
        id="house"
        aria-labelledby="manifesto-heading"
      >
        <Spark className={styles.manifestoStar} />
        <div className="container">
          <div className={styles.manifestoTop}>
            <Reveal>
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" aria-hidden="true" />
                02 &mdash; The house
              </span>
            </Reveal>
            <Reveal delay={90}>
              <p className={styles.manifestoAside}>
                A bar, a kitchen and a late room under one roof &mdash; part
                of Rua da Rosa since {site.founded}.
              </p>
            </Reveal>
          </div>

          <h2 id="manifesto-heading" className={styles.manifestoTitle}>
            <Reveal as="span" className={styles.manifestoLine}>
              A room built for
            </Reveal>
            <Reveal as="span" className={styles.manifestoLine} delay={70}>
              long dinners,
            </Reveal>
            <Reveal
              as="span"
              className={`${styles.manifestoLine} ${styles.manifestoLineItalic}`}
              delay={140}
            >
              loud toasts
            </Reveal>
            <Reveal as="span" className={styles.manifestoLine} delay={210}>
              and slow last drinks.
            </Reveal>
          </h2>

          <div className={styles.manifestoBottom}>
            <Reveal className={styles.manifestoCopy} delay={80}>
              <p>
                Alder House started as a twelve-seat bar with one grill and a
                short list of things we liked to cook. A decade on, not much
                has changed: the fire is still lit around five, the bread is
                still baked beside it and the door still stays open later than
                planned on Fridays and Saturdays.
              </p>
              <p>
                There are three rooms to choose from &mdash; the candlelit main
                room, the long marble bar and the leafy terrace &mdash; plus
                the Late Room out back for records, low booths and last
                orders. Come for a quick glass or settle in until midnight.
              </p>
            </Reveal>
            <Reveal className={styles.manifestoAction} delay={160}>
              <Link href="/house" className="pill pill--light">
                Inside the house
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className={styles.capabilities}
        id="occasions"
        aria-labelledby="occasions-heading"
      >
        <div className="container">
          <div className={styles.capHead}>
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  03 &mdash; Occasions &amp; private hire
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="occasions-heading"
                className={styles.sectionTitle}
                delay={70}
              >
                A table for whatever
                <br />
                <span className={styles.titleItalic}>
                  you&rsquo;re celebrating.
                </span>
              </Reveal>
            </div>
            <Reveal className={styles.sectionAside} delay={140}>
              <p>
                Birthdays, anniversaries, business dinners, big nights &mdash;
                or the whole place to yourself. Tell us the occasion when you
                book and we&rsquo;ll shape the evening around it, from the
                cake on the table to the playlist in the Late Room.
              </p>
              <Link href="/occasions" className="arrow-link">
                Plan an occasion
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <ul className={styles.capList}>
            {capabilityLinks.map((capability, index) => (
              <li key={capability.id}>
                <Reveal delay={index * 55}>
                  <Link
                    href={`/occasions#${capability.id}`}
                    className={styles.capRow}
                  >
                    <span className={styles.capIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.capName}>{capability.label}</span>
                    <span className={styles.capDesc}>{capability.blurb}</span>
                    <span className={styles.capArrow} aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.inside} aria-labelledby="inside-heading">
        <div className={`container ${styles.insideGrid}`}>
          <Reveal className={styles.insideVisual} variant="mask">
            <div className={styles.insideImageWrap}>
              <Image
                src="/images/bar-pour.jpg"
                alt="A bartender pouring a vivid amber cocktail through a strainer into a glass, lit from behind at the bar."
                fill
                sizes="(max-width: 980px) 92vw, 54vw"
                className={styles.insideImage}
              />
            </div>
            <div className={styles.insideCaption}>
              <span className={styles.captionLine} aria-hidden="true" />
              The bar, just before service
            </div>
          </Reveal>

          <div className={styles.insideCopy}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                04 &mdash; At the bar
              </span>
            </Reveal>
            <Reveal
              as="h2"
              id="inside-heading"
              className={styles.insideTitle}
              delay={70}
            >
              Close to the fire.
              <br />
              <span className={styles.titleItalic}>Close to the glass.</span>
            </Reveal>
            <Reveal delay={130}>
              <p className={styles.insideLead}>
                The marble counter seats eight, and it is still the best seat
                in the house: the bartenders within reach, the grill in view
                and a drinks list built around Portuguese producers, small
                growers and things we like to drink ourselves.
              </p>
            </Reveal>
            <Reveal delay={190}>
              <p className={styles.insideBody}>
                Order a Negroni while you decide, ask for something by the
                glass, or let us mix whatever fits your mood. Zero-proof
                spritzes are made with the same care &mdash; and the kitchen
                will happily send out snacks to match.
              </p>
            </Reveal>

            <Reveal className={styles.insideFacts} delay={250}>
              <div>
                <span>Kitchen</span>
                <strong>Wood fire &amp; seasonal plates</strong>
              </div>
              <div>
                <span>Bar</span>
                <strong>Cocktails, wine &amp; zero-proof</strong>
              </div>
              <div>
                <span>Late room</span>
                <strong>Fri &amp; Sat, 22:00&ndash;02:00</strong>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <Link href="/menu" className="arrow-link">
                See what&rsquo;s on
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className={styles.directions}
        id="directions"
        aria-labelledby="directions-heading"
      >
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  05 &mdash; Design directions
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="directions-heading"
                className={styles.sectionTitle}
                delay={70}
              >
                One venue,
                <br />
                <span className={styles.titleItalic}>
                  four ways to feel.
                </span>
              </Reveal>
            </div>
            <Reveal className={styles.sectionAside} delay={140}>
              <p>
                Same house, same menu, same booking flow &mdash; shown four
                ways. Compare the directions side by side, then tell Abhra
                Works which one feels like you. They&rsquo;ll shape it around
                your restaurant, bar or venue.
              </p>
              <Link href="/concepts" className="arrow-link">
                Compare all four concepts
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <ul className={styles.directionGrid}>
            {concepts.map((concept, index) => (
              <li key={concept.slug}>
                <Reveal delay={index * 70}>
                  <Link
                    href={
                      concept.slug === "editorial"
                        ? "/concepts#editorial"
                        : concept.href
                    }
                    className={styles.directionCard}
                    data-cursor={
                      concept.slug === "editorial" ? "Compare" : "Open concept"
                    }
                  >
                    <div className={styles.directionPreview}>
                      <ConceptPreview slug={concept.slug} />
                    </div>
                    <div className={styles.directionMeta}>
                      <span className={styles.directionIndex}>
                        {concept.index}
                      </span>
                      <div className={styles.directionText}>
                        <h3 className={styles.directionName}>
                          {concept.name}
                        </h3>
                        <p className={styles.directionMood}>{concept.mood}</p>
                      </div>
                      <span className={styles.directionArrow} aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
