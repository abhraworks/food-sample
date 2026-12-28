import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "@/components/Icons";
import {
  agency,
  agencyMailto,
  defaultAgencySubject,
  site,
  socialMetadata,
} from "@/lib/site";
import styles from "../concepts/concepts.module.css";

const description =
  "How Alder House handles information on this website — in plain English. No trackers, no cookies, no server-side booking data. Demo bookings stay in your browser and the contact form opens your own email app.";

export const metadata: Metadata = {
  title: "Privacy",
  description,
  alternates: {
    canonical: "/privacy",
  },
  ...socialMetadata({
    title: "Privacy",
    description:
      "How Alder House handles information on this website — in plain English. Demo bookings stay in your browser; the contact form opens your email app.",
    path: "/privacy",
  }),
};

const sections = [
  { id: "short-version", number: "01", title: "The short version" },
  { id: "information-you-send", number: "02", title: "Information you send us" },
  { id: "bookings", number: "03", title: "Bookings on this device" },
  { id: "hosting", number: "04", title: "Hosting & server logs" },
  { id: "cookies", number: "05", title: "Cookies & analytics" },
  { id: "links", number: "06", title: "Links & third parties" },
  { id: "retention", number: "07", title: "How long we keep things" },
  { id: "your-choices", number: "08", title: "Your choices" },
  { id: "demo", number: "09", title: "A note on this demo" },
  { id: "changes", number: "10", title: "Changes & contact" },
];

export default function PrivacyPage() {
  return (
    <article className={styles.page}>
      <header className={styles.intro}>
        <div className="container">
          <div className={styles.introTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Privacy — The short version
            </span>
            <span className={styles.introTopNote}>
              Last updated <span aria-hidden="true">—</span> December 2026
            </span>
          </div>

          <Reveal as="h1" className={styles.introTitle}>
            Your privacy,
            <br />
            <span className={styles.introItalic}>in plain English.</span>
          </Reveal>

          <Reveal as="p" className={styles.introLede} delay={100}>
            No trackers, no cookies, no fine print. This page explains what
            happens to information when you visit this website, send an enquiry
            or try the demo booking flow &mdash; and why there&rsquo;s very
            little to worry about.
          </Reveal>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <div className={styles.demoBar}>
          <p>
            <strong>Demo notice:</strong> {site.name} is a fictional demo
            brand. This website and its four design directions are a showcase
            designed and built by{" "}
            <a
              className={styles.inlineLink}
              href={agencyMailto(defaultAgencySubject)}
            >
              {agency.name}
            </a>
            , the studio to contact about real work.
          </p>
        </div>

        <nav className={styles.toc} aria-label="On this page">
          <span className={styles.tocLabel}>On this page</span>
          <ol className={styles.tocList}>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={styles.tocLink}>
                  <span>{section.number}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.content}>
          <Reveal as="section" id="short-version" className={styles.section}>
            <span className={styles.sectionNumber}>01</span>
            <h2>The short version</h2>
            <p>
              This is a static showcase website for {site.name}, a fictional
              bar, kitchen and late-room demo brand presented by {agency.name}.
              There are no user accounts, no newsletter, no advertising pixels,
              no analytics trackers and no cookies set by this site. Demo
              bookings are kept only in your own browser, and the only personal
              information that leaves this site is what you choose to send by
              email.
            </p>
          </Reveal>

          <Reveal
            as="section"
            id="information-you-send"
            className={styles.section}
          >
            <span className={styles.sectionNumber}>02</span>
            <h2>Information you send us</h2>
            <p>
              Our contact form does not submit data to a server. When you press
              &ldquo;Prepare my email&rdquo;, your entries are checked in your
              browser and your email app opens with a pre-filled message.
              Nothing is sent or stored until you choose to send that email from
              your own email app.
            </p>
            <p>
              If you do email us, we receive your email address, your name, any
              details you choose to share &mdash; such as the occasion, your
              party size, a dish or drink you&rsquo;re asking about or anything
              the kitchen should know &mdash; and whatever else you put in your
              message. We use that information only to reply to you and, for a
              real venue, to manage your booking. We don&rsquo;t sell it, rent
              it or add you to marketing lists.
            </p>
          </Reveal>

          <Reveal as="section" id="bookings" className={styles.section}>
            <span className={styles.sectionNumber}>03</span>
            <h2>Bookings on this device</h2>
            <p>
              The booking flow on the <Link href="/book" className={styles.inlineLink}>Book a table</Link>{" "}
              page is a working front-end demo. Availability is generated in
              your browser and the bookings you confirm &mdash; your name,
              email, optional phone number, dietary notes, table, seats,
              occasion and extras &mdash; are saved in your browser&rsquo;s
              local storage under the key <code>alderhouse.bookings.v1</code>.
            </p>
            <p>
              Nothing is transmitted to a server, no table is actually
              reserved, no email is sent and no payment is taken. You can
              cancel a booking from the page or clear it completely by clearing
              this site&rsquo;s data in your browser settings. On a live venue
              website, the same flow would send the booking to the venue&rsquo;s
              reservation system, and this policy would be updated to explain
              how that data is processed.
            </p>
          </Reveal>

          <Reveal as="section" id="hosting" className={styles.section}>
            <span className={styles.sectionNumber}>04</span>
            <h2>Hosting &amp; server logs</h2>
            <p>
              Like most websites, the provider that hosts these pages may
              automatically process basic technical information such as your IP
              address, browser type, referring page and the time of your
              request. That information is used to deliver the site securely
              and prevent abuse. We don&rsquo;t use it to identify or track
              individual visitors.
            </p>
          </Reveal>

          <Reveal as="section" id="cookies" className={styles.section}>
            <span className={styles.sectionNumber}>05</span>
            <h2>Cookies &amp; analytics</h2>
            <p>
              This site does not set cookies for advertising, analytics or
              tracking, and we don&rsquo;t use third-party pixels, heatmaps or
              behavioural profiling. Local storage is used only to remember the
              demo bookings described above. If we ever add privacy-friendly
              analytics, this page will say so before anything changes.
            </p>
          </Reveal>

          <Reveal as="section" id="links" className={styles.section}>
            <span className={styles.sectionNumber}>06</span>
            <h2>Links &amp; third parties</h2>
            <p>
              Our pages include photography sourced from Pexels under the
              Pexels License and self-hosted on this site, and may link to
              external sites or services. We aren&rsquo;t responsible for how
              those services handle your information. Likewise, when you email
              us, your email provider and ours process the message under their
              own terms and privacy policies.
            </p>
          </Reveal>

          <Reveal as="section" id="retention" className={styles.section}>
            <span className={styles.sectionNumber}>07</span>
            <h2>How long we keep things</h2>
            <p>
              Demo bookings stay in your browser until you cancel them or clear
              your browser data. If you email us, we keep the conversation for
              as long as we need it to respond, deliver any agreed work and
              meet our accounting or legal obligations. If we don&rsquo;t end
              up working together, you can ask us to delete the correspondence
              and we&rsquo;ll do so unless the law requires us to keep it.
            </p>
          </Reveal>

          <Reveal as="section" id="your-choices" className={styles.section}>
            <span className={styles.sectionNumber}>08</span>
            <h2>Your choices</h2>
            <p>
              Depending on where you live, you may have the right to ask what
              personal information we hold about you, to request a copy,
              correction or deletion, or to object to certain uses. To make a
              request, email {agency.name} at{" "}
              <a
                className={styles.inlineLink}
                href={`mailto:${agency.email}`}
              >
                {agency.email}
              </a>
              . We may need to confirm your identity before we act on it.
            </p>
          </Reveal>

          <Reveal as="section" id="demo" className={styles.section}>
            <span className={styles.sectionNumber}>09</span>
            <h2>A note on this demo</h2>
            <div className={styles.note}>
              <p>
                <strong>{site.name}</strong> is a fictional demo brand, and
                this website &mdash; including its four design directions
                (Editorial, Signal, Nocturne and Poster) and the booking demo
                &mdash; is a portfolio demonstration designed and built by{" "}
                {agency.name}. The house name, Lisbon address, coordinates, menu
                items (Ember Bread &amp; Smoked Butter, Charred Leek, Almond
                &amp; Alder Oil, Wood-Fired Sea Bass, Chestnut &amp; Shiitake
                Tagliatelle, Alder Negroni, Smoked Old Fashioned, Fig Leaf
                Spritz and Burnt Honey Custard Tart), prices, events packages
                and the {site.email} address are illustrative demo content
                &mdash; not real products, reservations or client engagements.
              </p>
              <p>
                Photography is sourced from Pexels under the Pexels License,
                regraded and self-hosted. Instrument Serif, Manrope, Space
                Grotesk, Space Mono, Fraunces and Archivo Black are self-hosted
                under the SIL Open Font License.
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="changes" className={styles.section}>
            <span className={styles.sectionNumber}>10</span>
            <h2>Changes &amp; contact</h2>
            <p>
              If this policy changes, we&rsquo;ll update the date at the top of
              this page. Questions about anything here, or about the {site.name}{" "}
              demo? Email {agency.name} at{" "}
              <a
                className={styles.inlineLink}
                href={`mailto:${agency.email}`}
              >
                {agency.email}
              </a>{" "}
              &mdash; a real person will reply.
            </p>
          </Reveal>

          <Reveal className={styles.articleFoot} delay={60}>
            <p>Sound good? Let&rsquo;s talk about what you&rsquo;re looking for.</p>
            <Link href="/contact" className="pill pill--solid">
              Start a conversation
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
