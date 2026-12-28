"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import {
  BOOKING_DAYS_AHEAD,
  addDays,
  getDefaultDateISO,
  getTimesForDate,
  isOpenDay,
  isLateNight,
  parseISODate,
  timeSlots,
  toISODate,
} from "@/lib/booking";
import styles from "./home.module.css";

const emptySubscribe = () => () => {};

/**
 * Compact booking starter for the home page. Progressive enhancement: it is a
 * plain GET form to /book, then upgraded to a validated hand-off into step 2.
 * Today's date is only read once the browser is live, so the prerendered form
 * never disagrees with the visitor's calendar at hydration time.
 */
export default function QuickBooking() {
  const router = useRouter();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [party, setParty] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [error, setError] = useState("");

  const today = isClient ? new Date() : null;
  const minDate = today ? toISODate(today) : undefined;
  const maxDate = today ? toISODate(addDays(today, BOOKING_DAYS_AHEAD)) : undefined;
  const selectedDate = date || (today ? getDefaultDateISO(today) : "");

  const selected = selectedDate ? parseISODate(selectedDate) : null;
  const closed = selected ? !isOpenDay(selected) : false;
  const lateNight = selected ? isLateNight(selected) : false;

  const slots = useMemo(() => {
    if (!selectedDate) return [...timeSlots];
    const list = getTimesForDate(selectedDate);
    return list.length > 0 ? list : [...timeSlots];
  }, [selectedDate]);

  const selectedTime = slots.includes(time) ? time : "19:30";

  const handleDate = (value: string) => {
    setDate(value);
    setError("");
    if (value) {
      const list = getTimesForDate(value);
      if (list.length > 0 && !list.includes(time)) setTime("19:30");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const chosenDate = selectedDate || getDefaultDateISO(new Date());
    const chosen = parseISODate(chosenDate);
    if (!isOpenDay(chosen)) {
      setError("We're closed on Mondays — pick another day and we'll find you a table.");
      return;
    }
    const available = getTimesForDate(chosenDate);
    const chosenTime = available.includes(selectedTime) ? selectedTime : "19:30";
    setError("");
    router.push(
      `/book?party=${encodeURIComponent(party)}&date=${encodeURIComponent(chosenDate)}&time=${encodeURIComponent(chosenTime)}&step=table`,
    );
  };

  return (
    <div className={styles.wrap}>
      <form
        className={styles.card}
        action="/book"
        method="get"
        onSubmit={handleSubmit}
        aria-label="Quick table booking"
      >
        <div className={styles.head}>
          <div>
            <span className={styles.kicker}>Book a table</span>
            <p className={styles.title}>Your table is a few taps away.</p>
          </div>
          <span className={styles.badge}>Up to 8 online</span>
        </div>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="qb-party" className={styles.label}>
              Guests
            </label>
            <select
              id="qb-party"
              name="party"
              className={styles.control}
              value={party}
              onChange={(event) => setParty(event.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="qb-date" className={styles.label}>
              Date
            </label>
            <input
              id="qb-date"
              name="date"
              type="date"
              className={styles.control}
              value={selectedDate}
              min={minDate}
              max={maxDate}
              onChange={(event) => handleDate(event.target.value)}
              required
              aria-describedby={closed ? "qb-date-note" : undefined}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="qb-time" className={styles.label}>
              Time
            </label>
            <select
              id="qb-time"
              name="time"
              className={styles.control}
              value={selectedTime}
              onChange={(event) => setTime(event.target.value)}
              disabled={closed}
            >
              {slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                  {slot >= "22:00" ? " · Late" : ""}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submit} disabled={closed}>
            <span>Find a table</span>
            <ArrowRight />
          </button>
        </div>

        {closed ? (
          <p id="qb-date-note" className={styles.error} role="alert">
            Closed Mondays — the kitchen rests. Choose any other day.
          </p>
        ) : null}
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}

        <div className={styles.foot}>
          <p>
            {lateNight
              ? "Friday & Saturday: Late Room and 22:00+ sittings available."
              : "Pick your exact table and seats on the next step."}
          </p>
          <Link href="/occasions#private-hire" className={styles.hireLink}>
            Party of 9+? Private hire
            <ArrowUpRight />
          </Link>
        </div>
      </form>
    </div>
  );
}
