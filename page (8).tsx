import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Marquee } from "@/components/Icons";
import { socialMetadata } from "@/lib/site";
import styles from "./occasions.module.css";

const description =
  "Birthdays, anniversaries and proposals, business dinners, big nights and private hire at Alder House — the Late Room, the Terrace or the whole house, shaped around your evening.";

export const metadata: Metadata = {
  title: "Occasions & private hire",
  description,
  alternates: {
    canonical: "/occasions",
  },
  ...socialMetadata({
    title: "Occasions & private hire",
    description:
      "Birthdays, anniversaries, business dinners, big nights and private hire at Alder House in Príncipe Real, Lisbon.",
    path: "/occasions",
  }),
};

type Capability = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  body: string;
  includes: string[];
  image: string;
  imageAlt: string;
  linkHref: string;
  linkLabel: string;
  linkMeta: string;
};

const capabilities: Capability[] = [
  {
    id: "birthdays",
    index: "01",
    name: "Birthdays",
    kicker: "Candles, a cake worth sharing and a table that stays yours.",
    body: "From a quiet dinner for four to a proper party for twenty, we build the evening around the person in the middle of it. Tell us whose birthday it is when you book, choose the cake and a sparkling toast as extras, and we will keep the secret, dim the lights at the right moment and make sure the last plate arrives with candles.",
    includes: [
      "Tables for 2 to 8 booked online, 9+ by enquiry",
      "Burnt honey celebration cake with candles",
      "Sparkling toast poured as you sit",
      "A card signed by the kitchen",
      "Late Room booths after 22:00 on Fri & Sat",
      "Playlist requests welcome (within reason)",
    ],
    image: "/images/occasions-birthday.jpg",
    imageAlt:
      "Friends raising glasses around a candlelit birthday table laid with plates, wine and a cake.",
    linkHref: "/book?occasion=birthday",
    linkLabel: "Book a birthday table",
    linkMeta: "Up to 8 online · Cake & toast add-ons",
  },
  {
    id: "anniversaries",
    index: "02",
    name: "Anniversaries & proposals",
    kicker: "Quiet corners, a chilled glass waiting and a ring-safe place for the box.",
    body: "Some nights deserve a little more care than others. We will seat you away from the door and the speakers where we can, have something cold waiting at the table and give you space to enjoy it. If there is a question you are planning to ask, tell us in the booking notes — we have helped a lot of people keep a secret, and we know when to disappear.",
    includes: [
      "Quiet corner or window table request",
      "Chilled sparkling or dessert wine on arrival",
      "Flowers on the table from our neighbours",
      "Ring-safe pocket behind the bar for the box",
      "A handwritten card from the house",
      "Zero-proof pairings made with the same care",
    ],
    image: "/images/occasions-anniversary.jpg",
    imageAlt:
      "A couple sharing a quiet, candlelit anniversary dinner with wine and small plates.",
    linkHref: "/book?occasion=anniversary",
    linkLabel: "Book an anniversary table",
    linkMeta: "Quiet corner & chilled glasses",
  },
  {
    id: "business",
    index: "03",
    name: "Business dinners",
    kicker: "A calm table, considered wine and one bill at the end of the night.",
    body: "Alder House is a short walk from Príncipe Real's galleries and offices, and the main room's back tables are far enough from the bar for a real conversation. We offer a set menu for groups of six or more, a short wine list chosen to work across courses and a single invoice prepared in advance — no splitting, no awkward pauses, no rush to turn the table.",
    includes: [
      "Calm tables for 4 to 8 online, 9+ by enquiry",
      "Set menu at €42 or €52 per guest",
      "Wine pairings or a drinks tab on request",
      "One itemised invoice, paid by link or card",
      "Step-free entry and good acoustics",
      "Receipts and dietary notes handled ahead",
    ],
    image: "/images/house-dining.jpg",
    imageAlt:
      "A warm dining room with set tables, wine glasses and hanging lights at Alder House.",
    linkHref: "/contact",
    linkLabel: "Enquire about a business dinner",
    linkMeta: "Set menus from €42 per guest",
  },
  {
    id: "private-hire",
    index: "04",
    name: "Private hire",
    kicker: "The Late Room, the Terrace, the whole house — or all three.",
    body: "Take a corner of the house for your own people. The Late Room suits 20 to 40 guests with records, low booths and a bar of its own; the Terrace is ours from 18:00 for long summer dinners; and a full buyout gives you the kitchen, the main room and the Late Room until 02:00. We even open on Mondays for private hire, when the house is entirely yours.",
    includes: [
      "Late Room from 22:00, 20–40 guests",
      "Terrace dinner from 18:00, 12–30 guests",
      "Full house buyout, 60 seated / 90 standing",
      "Monday buyouts available on request",
      "Canapés, sharing feasts or seated set menus",
      "Own playlist, mic & projector on request",
    ],
    image: "/images/private-hire.jpg",
    imageAlt:
      "A private dining room set for a celebration with long tables, low amber lighting and a bar behind.",
    linkHref: "/contact",
    linkLabel: "Plan a private hire",
    linkMeta: "Replies within two working days",
  },
  {
    id: "big-nights",
    index: "05",
    name: "Big nights",
    kicker: "Engagements, graduations, new jobs, Tuesdays that need a lift.",
    body: "Some celebrations do not fit a single word. Bring the whole table, book the long oak table for eight, add a toast on arrival and let the evening run from the wood-fired kitchen into the Late Room. For anything that needs more than eight seats, send us a note with the date and headcount and we will find the right combination of rooms.",
    includes: [
      "Long table for 8 in the main room",
      "Toast on arrival & sharing-style menu",
      "Late Room entry on Fri & Sat until 02:00",
      "Group playlists & record requests",
      "9+ guests handled by our events team",
      "Gift vouchers for the guest of honour",
    ],
    image: "/images/occasions-group.jpg",
    imageAlt:
      "A group of friends toasting with drinks around a lively table in warm light.",
    linkHref: "/book?occasion=celebration",
    linkLabel: "Book a big night",
    linkMeta: "Table for 8 online · 9+ by enquiry",
  },
];

const steps = [
  {
    index: "01",
    title: "Tell us what you're celebrating",
    copy: "Book online for up to 8 — pick the date, time, table and exact seats — and choose the occasion plus any extras. For 9 or more, write to us with the date and headcount.",
  },
  {
    index: "02",
    title: "We hold the right table",
    copy: "We check the floor plan, confirm the table fits your group and send a note back if anything needs adjusting. No deposit for standard tables; private hire is confirmed with a short written plan.",
  },
  {
    index: "03",
    title: "Shape the evening",
    copy: "Cake, toast, flowers, quiet corner, step-free route, dietary notes — everything you pick is passed to the kitchen and the floor before you arrive. Private hire gets its own menu, drinks and music brief.",
  },
  {
    index: "04",
    title: "You arrive, we handle the rest",
    copy: "Give your name at the door — or the reference at the top of your booking. We keep the candles, the timing and the playlist to ourselves so you can stay in the conversation.",
  },
];

const packages = [
  {
    name: "The Table",
    tag: "Birthdays · anniversaries · big nights",
    timeline: "Up to 8 guests",
    copy: "For the nights that fit around one table. Book online, choose a table and seats in the room you like best, then add cake, a sparkling toast, flowers or a quiet corner.",
    features: [
      "Any table for 1–8 guests",
      "Occasion flagged for the kitchen",
      "Add-ons from €22 (some free)",
      "Late Room for 22:00+ sittings",
    ],
    featured: false,
    badge: "",
    href: "/book",
    linkLabel: "Book a table",
  },
  {
    name: "The Late Room",
    tag: "Private hire — weekends",
    timeline: "20–40 guests",
    copy: "The back room, from 22:00 on Fridays and Saturdays: low velvet booths, a record player, a dedicated bar and a door that stays open until 02:00. Arrive for dinner first or come straight upstairs.",
    features: [
      "Exclusive use of the Late Room",
      "Dedicated bartender & late bar",
      "Own playlist or vinyl requests",
      "Canapés or late-night snacks",
    ],
    featured: true,
    badge: "Most booked",
    href: "/contact",
    linkLabel: "Enquire about the Late Room",
  },
  {
    name: "The Whole House",
    tag: "Full buyout — any night",
    timeline: "60 seated · 90 standing",
    copy: "Every room, the terrace and the kitchen for your evening — including Mondays, when we open just for you. We start with a blank page: menu, drinks, music, layout and timings are shaped around your night.",
    features: [
      "Main room, bar, terrace & Late Room",
      "Monday buyouts available",
      "Seated feast or standing menu",
      "Events lead from first note to last",
    ],
    featured: false,
    badge: "",
    href: "/contact",
    linkLabel: "Plan a buyout",
  },
];

const faqs = [
  {
    question: "How do I book a table for a special occasion?",
    answer:
      "Use the booking page: choose your party, date and time, then pick a table and the exact seats on the floor plan. On the next step select the occasion — birthday, anniversary, date night, business dinner or other celebration — add anything you would like on the table, and confirm your details. This demo stores the booking in your browser and gives you a reference and a calendar file. For a live venue, the same flow would feed the reservation book.",
  },
  {
    question: "Can you cater for larger groups?",
    answer:
      "Online booking covers parties of up to 8. Tables for 9 or more are handled by our events team so we can combine tables or hold a room for you — write to us via the contact page with your preferred date, time and headcount and we will reply with options.",
  },
  {
    question: "Can I bring my own cake or decorations?",
    answer:
      "Our burnt honey celebration cake is the easiest option and can be added when you book. If you would like to bring your own cake, we charge a small plating fee of €2.50 per guest and will bring it out with candles. Balloons are welcome on tables; confetti cannons and open flames are not.",
  },
  {
    question: "What does private hire cost?",
    answer:
      "The Late Room works on a minimum spend from €900 on Friday and Saturday nights. Terrace dinners and full-house buyouts are quoted per event depending on the day, the menu and the drinks you choose. Monday buyouts start from €3,500. Every quote is itemised and held for seven days.",
  },
  {
    question: "Is the venue accessible?",
    answer:
      "Yes — step-free entry from Rua da Rosa, an accessible WC and tables with room for a wheelchair or pram. Add the free 'Step-free route' extra when you book, or tell us in your message so the team has everything ready.",
  },
  {
    question: "Can you handle allergies and dietary needs?",
    answer:
      "Always. Every dish carries its allergen notes on the menu, and the kitchen adapts where it can for vegetarian, vegan, gluten-free and nut-free guests. Add anything the team should know in the notes field when you book, and we will call you if we have a question.",
  },
];

export default function OccasionsPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Occasions &amp; private hire
            </span>
            <span className={styles.heroTopNote}>
              Five occasions <span aria-hidden="true">/</span> One house
            </span>
          </div>

          <Reveal as="h1" className={styles.heroTitle}>
            A table for whatever
            <br />
            <span className={styles.heroItalic}>you&rsquo;re celebrating.</span>
          </Reveal>

          <div className={styles.heroBody}>
            <Reveal className={styles.heroIntro} delay={100}>
              <p>
                Birthdays, anniversaries, business dinners, big nights &mdash;
                or the whole place to yourself. Tell us the occasion when you
                book and we&rsquo;ll shape the evening around it, from the cake
                on the table to the playlist in the Late Room.
              </p>
              <div className={styles.heroActions}>
                <Link href="/book" className="pill pill--solid">
                  Book a table
                  <ArrowUpRight />
                </Link>
                <Link href="/contact" className="arrow-link">
                  Ask about a private hire
                  <ArrowUpRight />
                </Link>
              </div>
            </Reveal>

            <Reveal
              as="nav"
              className={styles.heroIndex}
              delay={170}
              aria-label="Occasions on this page"
            >
              <span className={styles.indexLabel}>On this page</span>
              <ol className={styles.indexList}>
                {capabilities.map((capability) => (
                  <li key={capability.id}>
                    <a href={`#${capability.id}`} className={styles.indexLink}>
                      <span>{capability.index}</span>
                      {capability.name}
                      <span className={styles.indexArrow} aria-hidden="true">
                        &darr;
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </header>

      <Reveal className={styles.heroMedia} variant="mask">
        <Image
          src="/images/occasions-hero.jpg"
          alt="A long table laid for a celebration at Alder House, with candles, wine glasses and shared plates in warm lamplight."
          fill
          preload
          sizes="100vw"
          className={styles.heroImage}
          style={{ objectPosition: "50% 55%" }}
        />
        <div className={styles.heroMediaShade} aria-hidden="true" />
        <div className={`container ${styles.heroMediaOverlay}`}>
          <span className={styles.heroMediaTag}>
            <span className={styles.heroMediaDot} aria-hidden="true" />
            Celebrations at Alder House
          </span>
          <span className={styles.heroMediaPlace}>
            Rua da Rosa &middot; Príncipe Real
          </span>
        </div>
      </Reveal>

      <Marquee
        label="Occasions at Alder House"
        items={[
          "Birthdays",
          "Anniversaries & proposals",
          "Business dinners",
          "Private hire",
          "Big nights",
        ]}
        duration={42}
      />

      <section className={styles.capabilities} aria-label="The five occasions">
        <div className="container">
          {capabilities.map((capability) => (
            <article
              key={capability.id}
              id={capability.id}
              className={styles.capability}
            >
              <Reveal className={styles.capIntro}>
                <span className={styles.capIndex}>
                  {capability.index} <span aria-hidden="true">/</span> 05
                </span>
                <h2 className={styles.capName}>{capability.name}</h2>
                <p className={styles.capKicker}>{capability.kicker}</p>
              </Reveal>

              <div className={styles.capDetail}>
                <Reveal as="p" className={styles.capBody} delay={70}>
                  {capability.body}
                </Reveal>

                <div className={styles.capPanel}>
                  <Reveal delay={110}>
                    <h3 className={styles.capPanelTitle}>
                      What&rsquo;s included
                    </h3>
                    <ul className={styles.capList}>
                      {capability.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={160}>
                    <Link
                      href={capability.linkHref}
                      className={styles.capRelated}
                      data-cursor="Make it happen"
                    >
                      <div className={styles.capRelatedImage}>
                        <Image
                          src={capability.image}
                          alt={capability.imageAlt}
                          fill
                          sizes="(max-width: 600px) 92vw, (max-width: 1000px) 44vw, 300px"
                          className={styles.capRelatedCover}
                        />
                      </div>
                      <div className={styles.capRelatedMeta}>
                        <span className={styles.capRelatedLabel}>
                          Make it happen
                        </span>
                        <span className={styles.capRelatedName}>
                          {capability.linkLabel}
                          <ArrowUpRight />
                        </span>
                        <span className={styles.capRelatedSub}>
                          {capability.linkMeta}
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-heading">
        <div className={styles.processGlow} aria-hidden="true" />
        <div className="container">
          <div className={styles.processTop}>
            <div>
              <Reveal>
                <span className="eyebrow eyebrow--light">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  How it works
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="process-heading"
                className={styles.processTitle}
                delay={70}
              >
                From first note
                <br />
                <span className={styles.processItalic}>
                  to lit candles.
                </span>
              </Reveal>
            </div>
            <Reveal as="p" className={styles.processAside} delay={130}>
              No forms in triplicate, no event-manager jargon. A short
              conversation, a clear plan and a team that has done this a few
              hundred times before.
            </Reveal>
          </div>

          <ol className={styles.processGrid}>
            {steps.map((step, index) => (
              <li key={step.index}>
                <Reveal className={styles.processStep} delay={index * 70}>
                  <span className={styles.stepIndex}>{step.index}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepCopy}>{step.copy}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className={styles.processFoot} delay={120}>
            <p>
              Booking online takes about two minutes. For{" "}
              <strong>private hire and parties of 9+</strong>, we usually reply
              within two working days.
            </p>
            <Link href="/book" className="pill pill--light">
              Start a booking
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.engagements}
        aria-labelledby="engagements-heading"
      >
        <div className="container">
          <div className={styles.engagementsHead}>
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  Ways to celebrate
                </span>
              </Reveal>
              <Reveal
                as="h2"
                id="engagements-heading"
                className={styles.engagementsTitle}
                delay={70}
              >
                Three ways in.
                <br />
                <span className={styles.inkItalic}>One standard.</span>
              </Reveal>
            </div>
            <Reveal as="p" className={styles.engagementsAside} delay={130}>
              Whether it&rsquo;s one table for a birthday or the whole house
              until 02:00, we&rsquo;ll shape the right evening around the
              occasion, the people and the budget.
            </Reveal>
          </div>

          <div className={styles.engagementGrid}>
            {packages.map((offer, index) => (
              <Reveal
                key={offer.name}
                className={`${styles.offer} ${offer.featured ? styles.offerFeatured : ""}`}
                delay={index * 80}
              >
                <div className={styles.offerTop}>
                  <span className={styles.offerTag}>{offer.tag}</span>
                  {offer.badge ? (
                    <span className={styles.offerBadge}>{offer.badge}</span>
                  ) : null}
                </div>

                <h3 className={styles.offerName}>{offer.name}</h3>
                <p className={styles.offerCopy}>{offer.copy}</p>

                <div className={styles.offerTimeline}>
                  <span>Typical size</span>
                  <strong>{offer.timeline}</strong>
                </div>

                <ul className={styles.offerList}>
                  {offer.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <Link
                  href={offer.href}
                  className={`${styles.offerLink} ${offer.featured ? styles.offerLinkLight : ""}`}
                >
                  {offer.linkLabel}
                  <ArrowUpRight />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.engagementNote} delay={120}>
            <p>
              Private hire quotes are itemised and held for seven days. Tell us
              the date, the headcount and the feeling you&rsquo;re after, and
              we&rsquo;ll always recommend the right fit &mdash; even if
              that&rsquo;s a table for four rather than the whole house.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className={`container ${styles.faqGrid}`}>
          <div className={styles.faqIntro}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Questions, answered
              </span>
            </Reveal>
            <Reveal
              as="h2"
              id="faq-heading"
              className={styles.faqTitle}
              delay={70}
            >
              Before you
              <br />
              <span className={styles.inkItalic}>ask.</span>
            </Reveal>
            <Reveal as="p" className={styles.faqLead} delay={130}>
              A few things people usually want to know before they book. For
              anything else, write to us &mdash; we&rsquo;re quick to reply and
              happy to talk it through.
            </Reveal>
            <Reveal delay={180}>
              <Link href="/contact" className="arrow-link">
                Ask us anything
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <Reveal className={styles.faqList} delay={100}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true" />
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className={styles.closing} aria-label="Book a table">
        <div className="container">
          <Reveal className={styles.closingInner}>
            <p className={styles.closingNote}>
              Something to celebrate? <em>Let&rsquo;s set the table.</em>
            </p>
            <Link href="/book" className="pill pill--solid">
              Book a table
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
