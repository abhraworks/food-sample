import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Spark } from "@/components/Icons";
import {
  agency,
  agencyMailto,
  defaultAgencySubject,
  site,
  socialMetadata,
} from "@/lib/site";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

const description =
  "Write to Alder House — tables and general questions, birthdays and anniversaries, private hire, big groups, allergies and access, press or collaborations. We reply within two working days from Príncipe Real, Lisbon.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: {
    canonical: "/contact",
  },
  ...socialMetadata({
    title: "Contact",
    description:
      "Write to Alder House — birthdays, anniversaries, private hire, large groups or a simple question about the menu. We reply within two working days.",
    path: "/contact",
  }),
};

const nextSteps = [
  {
    index: "01",
    title: "You write",
    copy: "Share the date, the headcount and the feeling you\u2019re after \u2014 or just ask a question. A quick note and a full brief are equally welcome.",
  },
  {
    index: "02",
    title: "We reply",
    copy: "Within two working days you\u2019ll hear from a real person from the house, usually with a couple of options and anything we need to know before confirming.",
  },
  {
    index: "03",
    title: "We set the table",
    copy: "For private hire and big groups we send a short written plan \u2014 menu, drinks, timings and playlist \u2014 and hold the date while you decide.",
  },
];

export default function ContactPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Contact — Say hello
            </span>
            <span className={styles.heroTopNote}>
              Replies within two working days
            </span>
          </div>

          <Reveal as="h1" className={styles.heroTitle}>
            Start with a
            <br />
            <span className={styles.heroItalic}>hello.</span>
          </Reveal>
        </div>
      </header>

      <section className={styles.demoBand} aria-label="About this demo">
        <div className="container">
          <div className={styles.demoBandInner}>
            <p className={styles.demoBandLabel}>
              <span className={styles.demoBandDot} aria-hidden="true" />
              Demo showcase &mdash; {site.name} is fictional
            </p>
            <p className={styles.demoBandText}>
              The form below is part of the demo and opens an email to a sample
              address. To commission a website of your own, talk to{" "}
              <strong>{agency.name}</strong>, the studio behind this showcase.
            </p>
            <a
              href={agencyMailto(defaultAgencySubject)}
              className={styles.demoBandCta}
            >
              Talk to {agency.name}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Contact details and enquiry form">
        <div className={`container ${styles.layout}`}>
          <div className={styles.info}>
            <Reveal>
              <p className={styles.lead}>
                Planning a birthday, an anniversary or a proper night out?
                Thinking about the Late Room for forty people? Or simply
                wondering what&rsquo;s good on the menu this week? Tell us a
                little about what you have in mind and we&rsquo;ll take it from
                there &mdash; no hard sell, no jargon, no pressure.
              </p>
            </Reveal>

            <Reveal className={styles.direct} delay={80}>
              <span className={styles.directLabel}>Prefer to write directly?</span>
              <a href={`mailto:${site.email}`} className={styles.directEmail}>
                {site.email}
                <ArrowUpRight />
              </a>
              <div className={styles.directMeta}>
                <p>
                  <span>The house</span>
                  {site.addressLine}
                  <br />
                  {site.locationLine}
                </p>
                <p>
                  <span>Availability</span>
                  <span className={styles.available}>
                    <span className={styles.pulse} aria-hidden="true" />
                    {site.availability}
                  </span>
                </p>
                <p>
                  <span>Telephone</span>
                  <a href={site.phoneHref} className={styles.directMetaLink}>
                    {site.phone}
                  </a>
                </p>
              </div>
            </Reveal>

            <Reveal className={styles.steps} delay={140}>
              <h2 className={styles.stepsTitle}>What happens next</h2>
              <ol>
                {nextSteps.map((step) => (
                  <li key={step.index} className={styles.step}>
                    <span className={styles.stepIndex}>{step.index}</span>
                    <div>
                      <h3 className={styles.stepName}>{step.title}</h3>
                      <p className={styles.stepCopy}>{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className={styles.infoQuote} delay={190}>
              <Spark className={styles.infoQuoteStar} />
              <p>
                Booking a table for eight or fewer? You can pick your exact
                table and seats online in about two minutes &mdash; no need to
                write to us first.
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.formCard} delay={100}>
            <div className={styles.formHead}>
              <div className={styles.formHeadTop}>
                <span className={styles.formLabel}>
                  <span className={styles.formLabelDot} aria-hidden="true" />
                  Enquiry form
                </span>
                <span className={styles.formStep}>One short step</span>
              </div>
              <h2 className={styles.formTitle}>Tell us a little.</h2>
              <p className={styles.formIntro}>
                A few lines are enough to get started. Fields marked{" "}
                <span aria-hidden="true">*</span> are required.
              </p>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section
        className={styles.reassure}
        aria-label="Explore before getting in touch"
      >
        <div className="container">
          <Reveal className={styles.reassureInner}>
            <div>
              <span className={styles.reassureLabel}>Still exploring?</span>
              <p className={styles.reassureText}>
                Take your time. Have a look at the menu and the occasions
                we&rsquo;re good at &mdash; then write when you&rsquo;re ready,
                or just book the table.
              </p>
            </div>
            <div className={styles.reassureLinks}>
              <Link href="/menu" className={styles.reassureLink}>
                <span>The menu</span>
                <ArrowUpRight />
              </Link>
              <Link href="/occasions" className={styles.reassureLink}>
                <span>Occasions &amp; hire</span>
                <ArrowUpRight />
              </Link>
              <Link href="/book" className={styles.reassureLink}>
                <span>Book a table</span>
                <ArrowUpRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
