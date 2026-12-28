import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowRight, ArrowUpRight, Spark } from "@/components/Icons";
import { site, socialMetadata } from "@/lib/site";
import styles from "./house.module.css";

const description =
  "Alder House is a neighbourhood bar and kitchen in Príncipe Real, Lisbon — wood-fired plates, a serious drinks list, a leafy terrace and a Late Room that carries on until 02:00.";

export const metadata: Metadata = {
  title: "The house",
  description,
  alternates: {
    canonical: "/house",
  },
  ...socialMetadata({
    title: "The house",
    description:
      "Inside Alder House — a bar, kitchen and late rooms on Rua da Rosa in Príncipe Real, Lisbon. Part of the street since 2016.",
    path: "/house",
  }),
};

const facts = [
  { label: "On the street since", value: "2016" },
  { label: "Seats", value: "58 inside · 24 terrace" },
  { label: "Find us", value: "Rua da Rosa, Príncipe Real" },
];

const beliefs = [
  {
    title: "Cook with fire.",
    copy: "The wood oven and grill are lit every afternoon around five. Most of what leaves the kitchen has met the coals — leeks blackened until sweet, bread baked beside the embers, fish cooked simply over oak.",
  },
  {
    title: "Pour with care.",
    copy: "The bar is not an afterthought. A short list of Portuguese growers, cocktails stirred properly and zero-proof spritzes made with the same attention as the strong ones.",
  },
  {
    title: "Keep the door open.",
    copy: "Dinner can run long and that is the point. On Fridays and Saturdays the Late Room stays open until 02:00 with records, low booths and a last round for anyone still standing.",
  },
  {
    title: "Know the neighbours.",
    copy: "We buy from the market at dawn, flowers from the shop across the road and bread from our own oven. A house is only as good as the street it sits on.",
  },
];

const houseWays = [
  {
    title: "A kitchen you can see",
    copy: "The pass sits in the middle of the main room, so the fire, the plating and the occasional burst of laughter are part of dinner rather than hidden behind a swing door.",
  },
  {
    title: "Three rooms, one evening",
    copy: "Start with a spritz on the terrace, move to the main room for the sea bass, finish in the Late Room with a Smoked Old Fashioned and a record you have not heard in years.",
  },
  {
    title: "Tables for all sizes",
    copy: "Two by the window, a long oak table for eight, stools along the marble for a solo drink or a quick plate. Book online and choose the exact table and seats you want.",
  },
  {
    title: "Open seven days for private hire",
    copy: "We close on Mondays to reset, bake and sharpen — but the whole house is available to hire on Mondays for parties, launches and dinners that need the room to themselves.",
  },
];

const rooms = [
  {
    title: "The main room",
    copy: "Warm wood, low pendant lights and 32 seats close to the open kitchen. Banquettes for four, a round six and the long oak table for eight.",
  },
  {
    title: "The terrace",
    copy: "A leafy courtyard under strings of bulbs at the back of the house. Covered and heated when it rains, and the first table to go on a warm Lisbon night.",
  },
  {
    title: "The bar",
    copy: "Eight stools along the long marble counter, with the bottles, the bartenders and the full drinks list within arm's reach. Walk-ins welcome; best for one or two.",
  },
  {
    title: "The Late Room",
    copy: "Out back, opened at 22:00 on Fridays and Saturdays: low velvet booths, a record player, a small bar and a door that stays open until 02:00.",
  },
];

const goodFit = [
  "You like dinner to take its time, with a fire in the room and a proper drink in hand.",
  "You want a table for a birthday, an anniversary or a big night without a spreadsheet.",
  "You care where the fish, vegetables and wine come from — and like hearing about it.",
  "You want to bring the whole team, the whole family or the whole house in for a private evening.",
];

const notFit = [
  "You are after a quiet, formal dining room with white tablecloths and hushed service.",
  "You want a rushed pre-theatre plate in twenty minutes flat.",
  "You need a nightclub for 300 with a DJ booth and bottle sparklers.",
  "You believe a good Negroni should come out of a slush machine.",
];

export default function HousePage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The house — Est. {site.founded}
            </span>
            <span className={styles.heroTopNote}>{site.locationLine}</span>
          </div>

          <Reveal as="h1" className={styles.heroTitle}>
            Bar, kitchen
            <br />
            <span className={styles.heroItalic}>&amp; late rooms.</span>
          </Reveal>

          <div className={styles.heroBottom}>
            <Reveal as="p" className={styles.heroLead} delay={100}>
              {site.name} is a neighbourhood bar and kitchen on Rua da Rosa in
              Príncipe Real. A wood-fired grill, a long marble bar and three
              rooms that carry on late &mdash; built for long dinners, loud
              toasts and slow last drinks.
            </Reveal>

            <Reveal className={styles.heroFacts} delay={180}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </header>

      <section className={styles.stage} aria-label="Inside the house">
        <Reveal className={styles.stageMedia} variant="mask">
          <Image
            src="/images/house-dining.jpg"
            alt="The main dining room at Alder House, with set tables, wine glasses and warm pendant lights glowing over the bar."
            fill
            sizes="100vw"
            preload
            className={styles.stageImage}
          />
          <div className={styles.stageShade} aria-hidden="true" />
          <div className={`container ${styles.stageOverlay}`}>
            <span className={styles.stageTag}>
              <span className={styles.stageDot} aria-hidden="true" />
              The main room, before service
            </span>
            <span className={styles.stagePlace}>{site.coordinates}</span>
          </div>
        </Reveal>
        <div className={`container ${styles.stageCaption}`}>
          <span>01 — Where the evening starts</span>
          <p>
            Candles lit, glasses polished, the fire already going. The front
            door opens onto the bar, and the whole house smells of bread and
            woodsmoke before the first guest arrives.
          </p>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.aboutAside}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                02 — Who we are
              </span>
            </Reveal>
            <Reveal as="p" className={styles.aboutAsideNote} delay={80}>
              A neighbourhood house, built for long attention spans.
            </Reveal>
          </div>

          <div className={styles.aboutBody}>
            <Reveal as="h2" id="about-heading" className={styles.aboutLede}>
              We started with a twelve-seat bar, one grill and a short list of
              things we liked to cook.{" "}
              <em>A decade on, not much has changed.</em>
            </Reveal>

            <div className={styles.aboutCols}>
              <Reveal delay={80}>
                <p>
                  The room grew, the menu moved with the market, and the fire
                  still gets lit around five every afternoon. The bread is
                  still baked beside it, the butter is still churned in-house
                  and the door still stays open later than planned on Fridays
                  and Saturdays.
                </p>
              </Reveal>
              <Reveal delay={150}>
                <p>
                  <em>Alder</em> is the tree that grows where land meets water
                  &mdash; resilient, generous and at home in changing weather.
                  It felt like the right name for a house on a Lisbon street
                  corner: rooted here, open to whoever walks in, and best
                  enjoyed slowly.
                </p>
              </Reveal>
            </div>

            <Reveal className={styles.aboutPull} delay={200}>
              <Spark className={styles.aboutPullStar} />
              <p>
                Three rooms, one kitchen and a bar that takes its job seriously
                without taking itself too seriously. Whoever is on the door
                will remember your name by the second visit.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.beliefs} aria-labelledby="beliefs-heading">
        <Spark className={styles.beliefsStar} />
        <div className="container">
          <div className={styles.beliefsTop}>
            <div>
              <Reveal>
                <span className="eyebrow eyebrow--light">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  03 — What we believe
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="beliefs-heading"
                className={styles.beliefsTitle}
                delay={70}
              >
                Four things we
                <br />
                <span className={styles.beliefsItalic}>hold on to.</span>
              </Reveal>
            </div>
            <Reveal as="p" className={styles.beliefsAside} delay={130}>
              They&rsquo;re not slogans on a wall. They&rsquo;re the reasons the
              fire is lit at five, the bread is baked next to it and the Late
              Room stays open until 02:00.
            </Reveal>
          </div>

          <ol className={styles.beliefsGrid}>
            {beliefs.map((belief, index) => (
              <li key={belief.title}>
                <Reveal className={styles.beliefCard} delay={index * 70}>
                  <span className={styles.beliefIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.beliefName}>{belief.title}</h3>
                  <p className={styles.beliefCopy}>{belief.copy}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.working} aria-labelledby="working-heading">
        <div className={`container ${styles.workingGrid}`}>
          <div className={styles.workingIntro}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                04 — How the house runs
              </span>
            </Reveal>
            <Reveal
              as="h2"
              id="working-heading"
              className={styles.workingTitle}
              delay={70}
            >
              One address,
              <br />
              <span className={styles.inkItalic}>three rooms, one fire.</span>
            </Reveal>
            <Reveal as="p" className={styles.workingLead} delay={130}>
              Everything happens around the same small kitchen and the same
              long bar. That keeps the cooking honest, the drinks cold and the
              welcome warm.
            </Reveal>

            <Reveal className={styles.workingVisual} variant="mask" delay={170}>
              <div className={styles.workingImageWrap}>
                <Image
                  src="/images/house-kitchen.jpg"
                  alt="A chef working at the pass in the open kitchen at Alder House, plates lined up under warm lights."
                  fill
                  sizes="(max-width: 960px) 92vw, 42vw"
                  className={styles.workingImage}
                />
              </div>
              <p className={styles.workingCaption}>
                <span>At the pass</span> Plates go out under the lamps, straight
                from the fire to the room.
              </p>
            </Reveal>
          </div>

          <ol className={styles.workingList}>
            {houseWays.map((way, index) => (
              <li key={way.title}>
                <Reveal className={styles.way} delay={index * 60}>
                  <span className={styles.wayIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={styles.wayTitle}>{way.title}</h3>
                    <p className={styles.wayCopy}>{way.copy}</p>
                  </div>
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal className={styles.workingLink} delay={240}>
                <Link href="/menu" className="arrow-link">
                  See what&rsquo;s on the menu
                  <ArrowUpRight />
                </Link>
              </Reveal>
            </li>
          </ol>
        </div>
      </section>

      <section className={styles.roles} aria-labelledby="roles-heading">
        <div className="container">
          <div className={styles.rolesHead}>
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  05 — The rooms
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="roles-heading"
                className={styles.rolesTitle}
                delay={70}
              >
                Pick your corner
                <br />
                <span className={styles.inkItalic}>of the house.</span>
              </Reveal>
            </div>
            <Reveal as="p" className={styles.rolesAside} delay={130}>
              Every table has a different view and a different volume level.
              Choose your room, table and exact seats when you book online
              &mdash; or ask us and we&rsquo;ll point you right.
            </Reveal>
          </div>

          <ol className={styles.rolesGrid}>
            {rooms.map((room, index) => (
              <li key={room.title}>
                <Reveal className={styles.roleCard} delay={index * 70}>
                  <div className={styles.roleTop}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Spark className={styles.roleSpark} />
                  </div>
                  <h3 className={styles.roleName}>{room.title}</h3>
                  <p className={styles.roleCopy}>{room.copy}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.fit} aria-labelledby="fit-heading">
        <div className={`container ${styles.fitGrid}`}>
          <div className={styles.fitIntro}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                06 — Good fit
              </span>
            </Reveal>
            <Reveal
              as="h2"
              id="fit-heading"
              className={styles.fitTitle}
              delay={70}
            >
              A table works best when{" "}
              <span className={styles.inkItalic}>both sides know.</span>
            </Reveal>
            <Reveal as="p" className={styles.fitLead} delay={130}>
              We&rsquo;re not the right room for every night out. Here&rsquo;s
              an honest sense of who feels at home at Alder House &mdash; and
              who might be happier elsewhere.
            </Reveal>
            <Reveal delay={190}>
              <Link href="/contact" className="pill pill--solid">
                Talk to the house
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <div className={styles.fitCols}>
            <Reveal className={styles.fitCard} delay={90}>
              <h3 className={styles.fitCardTitle}>
                <span aria-hidden="true">+</span> We&rsquo;re likely a fit if
              </h3>
              <ul>
                {goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.fitCard} delay={160}>
              <h3 className={styles.fitCardTitle}>
                <span aria-hidden="true">−</span> Probably not if
              </h3>
              <ul>
                {notFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.nextBand} aria-label="Explore next">
        <div className={`container ${styles.nextBandInner}`}>
          <div>
            <span className={styles.nextBandLabel}>Next</span>
            <p className={styles.nextBandTitle}>
              Come and see <em>for yourself.</em>
            </p>
          </div>
          <div className={styles.nextBandLinks}>
            <Link href="/menu" className={styles.nextBandLink}>
              <span>The menu</span>
              <ArrowRight />
            </Link>
            <Link href="/occasions" className={styles.nextBandLink}>
              <span>Occasions &amp; hire</span>
              <ArrowRight />
            </Link>
            <Link href="/book" className={styles.nextBandLink}>
              <span>Book a table</span>
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
