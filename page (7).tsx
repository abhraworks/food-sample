import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "@/components/Icons";
import MenuExplorer from "./MenuExplorer";
import { menuItems } from "@/lib/menu";
import { socialMetadata } from "@/lib/site";
import styles from "./menu.module.css";

const description =
  "The Alder House menu — wood-fired plates, signature cocktails and late-night sweets, cooked and poured daily in Príncipe Real, Lisbon.";

export const metadata: Metadata = {
  title: "Menu",
  description,
  alternates: {
    canonical: "/menu",
  },
  ...socialMetadata({
    title: "Menu",
    description,
    path: "/menu",
  }),
};

export default function MenuPage() {
  return (
    <>
      <header className={styles.pageHeader}>
        <div className="container">
          <div className={styles.crumbs}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The menu
            </span>
            <span className={styles.crumbNote}>
              Kitchen, bar &amp; late &mdash; Served Tue to Sun
            </span>
          </div>

          <div className={styles.headRow}>
            <Reveal as="h1" className={styles.title}>
              Cooked over fire,
              <br />
              <span className={styles.titleItalic}>poured with care.</span>
            </Reveal>

            <Reveal className={styles.headAside} delay={110}>
              <p>
                Eight things we&rsquo;re known for &mdash; four from the
                wood-fired kitchen, three from the bar and one for the last
                hour of the night. Menus change with the market, so a dish may
                move on; the fire, the bread and the Negroni are forever.
              </p>
              <p className={styles.headAsideNote}>
                Kitchen 12:00&ndash;15:00 &amp; 17:30&ndash;22:30 &middot; Bar
                until close
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <MenuExplorer items={menuItems} />

      <section className={styles.closing} aria-label="Book a table">
        <div className="container">
          <Reveal className={styles.closingInner}>
            <p className={styles.closingNote}>
              Not sure what to order? <em>Book a table and we&rsquo;ll help.</em>
            </p>
            <div className={styles.closingActions}>
              <Link href="/book" className="pill pill--solid">
                Book a table
                <ArrowUpRight />
              </Link>
              <Link href="/contact" className="arrow-link">
                Ask about allergies
                <ArrowUpRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
