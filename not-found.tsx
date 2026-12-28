import type { Metadata } from "next";
import Link from "next/link";
import Header, { Cursor } from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ArrowUpRight, Spark } from "@/components/Icons";
import styles from "@/components/components.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for has wandered off. Book a table, explore the menu, plan an occasion, compare design concepts or get in touch.",
};

const quickLinks = [
  { index: "01", label: "Book a table", href: "/book" },
  { index: "02", label: "Menu", href: "/menu" },
  { index: "03", label: "Occasions & private hire", href: "/occasions" },
  { index: "04", label: "Design concepts", href: "/concepts" },
  { index: "05", label: "Contact", href: "/contact" },
];

export default function RootNotFound() {
  return (
    <>
      <Header />
      <Cursor />
      <main id="main" tabIndex={-1}>
        <section className={styles.wrap} aria-labelledby="not-found-title">
          <Spark className={styles.decoStar} />
          <div className="container">
            <div className={styles.top}>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Error 404 — Off the map
              </span>
              <span className={styles.topNote}>Page not found</span>
            </div>

            <div className={styles.grid}>
              <div>
                <h1 id="not-found-title" className={styles.title}>
                  This page has
                  <br />
                  <span className={styles.titleItalic}>wandered off.</span>
                </h1>
                <p className={styles.lead}>
                  The link may be old, or the page may have moved. Either way,
                  there&rsquo;s plenty worth discovering just around the corner.
                </p>
                <div className={styles.nfActions}>
                  <Link href="/book" className="pill pill--solid">
                    Book a table
                    <ArrowUpRight />
                  </Link>
                  <Link href="/" className="arrow-link">
                    Back to home
                    <ArrowRight />
                  </Link>
                </div>
              </div>

              <div className={styles.code} aria-hidden="true">
                <span>4</span>
                <span className={styles.codeStar}>
                  <Spark />
                </span>
                <span>4</span>
              </div>
            </div>

            <nav className={styles.links} aria-label="Helpful links">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className={styles.link}>
                  <span className={styles.linkIndex}>{link.index}</span>
                  <span className={styles.linkLabel}>{link.label}</span>
                  <ArrowUpRight className={styles.linkArrow} />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
