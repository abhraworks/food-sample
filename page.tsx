import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site, socialMetadata } from "@/lib/site";
import { BOOKING_DAYS_AHEAD, MAX_ONLINE_PARTY } from "@/lib/booking";
import BookFlow from "./BookFlow";
import styles from "./booking.module.css";

const description =
  "Book a table at Alder House, Príncipe Real — choose your party, date and time, pick your exact table and seats, add a birthday cake, anniversary flowers or a sparkling toast, and get an instant reference.";

export const metadata: Metadata = {
  title: "Book a table",
  description,
  alternates: {
    canonical: "/book",
  },
  ...socialMetadata({
    title: "Book a table",
    description:
      "Choose your table and exact seats at Alder House — birthdays, anniversaries, business dinners and big nights, booked online in about two minutes.",
    path: "/book",
  }),
};

export default function BookPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Reservations &mdash; Book a table
            </span>
            <span className={styles.heroTopNote}>
              {site.addressLine} &middot; {site.locationLine}
            </span>
          </div>

          <div className={styles.heroRow}>
            <Reveal as="h1" className={styles.heroTitle}>
              Your table,
              <br />
              <span className={styles.heroItalic}>your seats.</span>
            </Reveal>

            <Reveal className={styles.heroAside} delay={110}>
              <p className={styles.heroLead}>
                Pick a night, choose your exact table and seats from the floor
                plan, tell us what you&rsquo;re celebrating &mdash; and
                we&rsquo;ll set the rest of the table.
              </p>
              <div className={styles.heroChips} aria-label="Booking at a glance">
                <span className={styles.heroChip}>Up to {MAX_ONLINE_PARTY} guests online</span>
                <span className={styles.heroChip}>{BOOKING_DAYS_AHEAD + 1} nights ahead</span>
                <span className={styles.heroChip}>Tables &amp; seats</span>
                <span className={styles.heroChip}>Birthdays &amp; anniversaries</span>
              </div>
              <p className={styles.heroHire}>
                Planning for 9 or more, or a private room? See{" "}
                <Link href="/occasions#private-hire">private hire</Link> or{" "}
                <Link href="/contact">ask the events team</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <noscript>
        <div className="container">
          <div className={styles.noScript}>
            <strong>Online booking needs JavaScript.</strong>
            The table picker, seat plan and saved bookings run in your browser,
            so this demo booking flow cannot start with scripts turned off. You
            can still{" "}
            <Link href="/menu">browse the menu</Link>,{" "}
            <Link href="/occasions">see occasions &amp; private hire</Link>, or{" "}
            <Link href="/contact">send us an enquiry</Link>, call{" "}
            <a href={site.phoneHref}>{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </div>
        </div>
      </noscript>

      <Suspense
        fallback={
          <div className="container">
            <div className={styles.loading} role="status" aria-live="polite">
              Setting the table&hellip;
            </div>
          </div>
        }
      >
        <BookFlow />
      </Suspense>
    </>
  );
}
