import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Spark } from "@/components/Icons";
import {
  agency,
  agencyMailto,
  capabilityLinks,
  defaultAgencySubject,
  primaryNav,
  site,
} from "@/lib/site";
import styles from "./components.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.footerCta}>
          <Reveal>
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              Reservations &amp; enquiries
            </span>
          </Reveal>

          <div className={styles.ctaRow}>
            <Reveal as="h2" className={styles.ctaTitle} delay={70}>
              Come for dinner.
              <br />
              <span className={styles.ctaItalic}>
                Stay for the night.
              </span>
            </Reveal>

            <Reveal className={styles.ctaAction} delay={170}>
              <Link href="/book" className="pill pill--accent">
                Book a table
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className={styles.footerGrid}>
          <div className={styles.brandCol}>
            <Link
              href="/"
              className={styles.footerLogo}
              aria-label={`${site.name} — home`}
            >
              <Spark className={styles.footerLogoMark} />
              <span className={styles.footerLogoText}>
                {site.logoFirst} <em>{site.logoSecond}</em>
              </span>
            </Link>
            <p className={styles.blurb}>
              A neighbourhood bar and kitchen in Príncipe Real — wood-fired
              plates, serious drinks and three rooms that carry on late. Part
              of the street since {site.founded}.
            </p>
            <p className={styles.est}>
              Bar, kitchen &amp; late rooms — since {site.founded}
            </p>
          </div>

          <nav className={styles.col} aria-label="Footer — explore">
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.list}>
              <li>
                <Link className={styles.footerLink} href="/">
                  Home
                </Link>
              </li>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link className={styles.footerLink} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Footer — occasions">
            <h3 className={styles.colTitle}>Occasions</h3>
            <ul className={styles.list}>
              {capabilityLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    className={styles.footerLink}
                    href={`/occasions#${item.id}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Get in touch</h3>
            <a
              className={`${styles.footerLink} ${styles.email}`}
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            <p className={styles.meta}>
              {site.addressLine}
              <br />
              {site.locationLine}
            </p>
            <p className={styles.availability}>
              <span className={styles.pulse} aria-hidden="true" />
              {site.availability}
            </p>
          </div>
        </div>

        <aside className={styles.agency} aria-label="About this demo">
          <div className={styles.agencyCopy}>
            <span className={styles.agencyLabel}>
              <span className={styles.agencyDot} aria-hidden="true" />
              Demo concept — built by {agency.name}
            </span>
            <p>
              <strong>{site.name}</strong> is a fictional demo venue. This
              site, its working booking demo and four design directions were
              made by <strong>{agency.name}</strong> to show what your own
              restaurant, bar or venue could look like.
            </p>
          </div>
          <div className={styles.agencyActions}>
            <a
              className={styles.agencyCta}
              href={agencyMailto(defaultAgencySubject)}
            >
              Talk to {agency.name}
              <ArrowUpRight />
            </a>
            <Link className={styles.agencySecondary} href="/concepts">
              Explore all four concepts
            </Link>
          </div>
        </aside>

        <div className={styles.bottom}>
          <p>
            &copy; {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <span aria-hidden="true">/</span>
            <a href="#top">Back to top &uarr;</a>
          </div>
        </div>
      </div>

      <div className={styles.giant} aria-hidden="true">
        {site.logoFirst.toUpperCase()}
      </div>
    </footer>
  );
}
