import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Spark } from "@/components/Icons";
import { getMenuItem, getNextMenuItem, menuItems } from "@/lib/menu";
import { socialMetadata } from "@/lib/site";
import styles from "../menu.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItem(slug);

  if (!item) {
    return { title: "Dish not found" };
  }

  const title = `${item.name} — ${item.course}`;

  return {
    title,
    description: item.metaDescription,
    alternates: {
      canonical: `/menu/${item.slug}`,
    },
    ...socialMetadata({
      title,
      description: item.metaDescription,
      path: `/menu/${item.slug}`,
    }),
  };
}

const categoryLabel = {
  Kitchen: "From the kitchen",
  Bar: "From the bar",
  Late: "The last course",
} as const;

export default async function MenuItemPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getMenuItem(slug);

  if (!item) notFound();

  const next = getNextMenuItem(item.slug);
  const total = String(menuItems.length).padStart(2, "0");

  const storyBlocks = [
    {
      label: "01 — The story",
      heading: "Where it comes from",
      text: item.story,
    },
    {
      label: "02 — How it's made",
      heading: "On the fire & in the glass",
      text: item.build,
    },
    {
      label: "03 — How to enjoy it",
      heading: "Order it with",
      text: item.pairing,
    },
  ] as const;

  const notes = [
    { label: "Allergens & diet", text: item.allergens },
    {
      label: "On the menu",
      text: `${item.category} · ${item.course} · ${item.format}`,
    },
    {
      label: "Price",
      text: `${item.price} · Menus move with the market, so small changes happen through the year.`,
    },
  ];

  return (
    <article className={styles.case}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.topbar}>
            <Link href="/menu" className={styles.back}>
              <span aria-hidden="true">&larr;</span> All plates &amp; pours
            </Link>
            <span className={styles.year}>
              {item.category} {item.index} / {total} &mdash; {item.price}
            </span>
          </div>

          <div className={styles.titleRow}>
            <Reveal as="h1" className={styles.caseTitle}>
              {item.name}
            </Reveal>
            <Reveal as="p" className={styles.tagline} delay={100}>
              {item.tagline}
            </Reveal>
          </div>
        </div>

        <Reveal className={styles.heroMedia} variant="mask">
          <Image
            src={item.cover}
            alt={item.coverAlt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className={styles.heroCover}
            style={{ objectPosition: item.coverPosition }}
          />
          <div className={styles.heroOverlay} aria-hidden="true" />
          <div className={`container ${styles.heroMetaWrap}`}>
            <div className={styles.heroMeta}>
              <span>{item.category}</span>
              <span>
                {item.course} &middot; {item.format}
              </span>
              <span>{item.price}</span>
            </div>
          </div>
        </Reveal>
      </header>

      <section className={styles.overview} aria-labelledby="overview-heading">
        <div className={`container ${styles.overviewGrid}`}>
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Overview
            </span>
          </Reveal>

          <div>
            <Reveal
              as="p"
              id="overview-heading"
              className={styles.lede}
              delay={60}
            >
              {item.summary}
            </Reveal>

            <Reveal delay={140}>
              <dl className={styles.facts}>
                <div>
                  <dt>Category</dt>
                  <dd>{item.category}</dd>
                </div>
                <div>
                  <dt>Course</dt>
                  <dd>{item.course}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>{item.price}</dd>
                </div>
                <div>
                  <dt>Style</dt>
                  <dd>{item.format}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal className={styles.overviewActions} delay={190}>
              <Link href="/book" className="pill pill--solid">
                Book a table
                <ArrowUpRight />
              </Link>
              <Link href="/menu" className="arrow-link">
                See the full menu
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.story} aria-label={`${item.name} story`}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyAside}>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {categoryLabel[item.category]}
              </span>
            </Reveal>
            <Reveal as="p" className={styles.storyAsideNote} delay={80}>
              The idea behind the plate, how it is made and what to order
              alongside it.
            </Reveal>
          </div>

          <div className={styles.storyBody}>
            {storyBlocks.map((block, index) => (
              <Reveal
                as="div"
                key={block.label}
                className={styles.storyBlock}
                delay={index * 40}
              >
                <div>
                  <span className={styles.storyLabel}>{block.label}</span>
                  <h2 className={styles.storyHeading}>{block.heading}</h2>
                </div>
                <p className={styles.storyText}>{block.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.scope} aria-label="Allergens and good to know">
        <div className={`container ${styles.scopeGrid}`}>
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Good to know
              </span>
            </Reveal>
            <Reveal as="p" className={styles.scopeIntro} delay={80}>
              Allergies and dietary needs are never a problem to ask about
              &mdash; tell us when you book and the kitchen will adapt where it
              can.
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ul className={styles.scopeList}>
              {notes.map((note) => (
                <li key={note.label}>
                  <span>{note.label}</span>
                  <strong>{note.text}</strong>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className={styles.feature} aria-label="A closer look">
        <div className={`container ${styles.featureGrid}`}>
          <Reveal className={styles.featureMedia} variant="mask">
            <div className={styles.featureImageWrap}>
              <Image
                src={item.detail}
                alt={item.detailAlt}
                fill
                sizes="(max-width: 980px) 92vw, 60vw"
                className={styles.featureImage}
              />
            </div>
            <p className={styles.featureCaption}>
              <span>{item.index}.1</span>
              {item.detailCaption}
            </p>
          </Reveal>

          <Reveal className={styles.featurePanel} delay={130}>
            <div className={styles.panelTop}>
              <Spark className={styles.panelSpark} />
              <span>The house note</span>
            </div>
            <blockquote className={styles.panelQuote}>
              &ldquo;{item.principle}&rdquo;
            </blockquote>
            <p className={styles.panelNote}>{item.principleNote}</p>
            <div className={styles.panelFoot}>
              <span>{item.name}</span>
              <span>{item.price}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.next} aria-label="Next on the menu">
        <Spark className={styles.nextStar} />
        <div className="container">
          <div className={styles.nextTop}>
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              Next on the menu
            </span>
            <span className={styles.nextCount}>
              {next.index} / {total}
            </span>
          </div>

          <Link
            href={`/menu/${next.slug}`}
            className={styles.nextLink}
            data-cursor="See next"
          >
            <div>
              <h2 className={styles.nextTitle}>{next.name}</h2>
              <p className={styles.nextTagline}>{next.tagline}</p>
              <span className={styles.nextCta}>
                See what&rsquo;s next
                <ArrowUpRight />
              </span>
            </div>

            <div className={styles.nextImageWrap}>
              <Image
                src={next.cover}
                alt=""
                fill
                sizes="(max-width: 760px) 92vw, (max-width: 1200px) 42vw, 520px"
                className={styles.nextImage}
                style={{ objectPosition: next.coverPosition }}
              />
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}
