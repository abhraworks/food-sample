"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Spark } from "@/components/Icons";
import {
  addOns,
  addOnTotal,
  buildCalendarFile,
  formatBookingDate,
  formatBookingDateShort,
  generateBookingReference,
  getAddOn,
  getDateOptions,
  getDefaultDateISO,
  getOccasion,
  getSlotService,
  getTimesForDate,
  getZoneAvailability,
  isLateNight,
  isOpenDay,
  isZoneOpenAt,
  loadBookings,
  occasionFromParam,
  occasionOptions,
  parseISODate,
  saveBookings,
  seatsLabel,
  toMiniBookings,
  zones,
  type DateOption,
  type DemoBooking,
  type OccasionId,
  type ZoneId,
} from "@/lib/booking";
import styles from "./booking.module.css";

type Step = 1 | 2 | 3 | 4 | 5;
type GuestField = "name" | "email" | "phone";
type GuestErrors = Partial<Record<GuestField, string>>;

const steps: { number: 1 | 2 | 3 | 4; label: string }[] = [
  { number: 1, label: "Party & time" },
  { number: 2, label: "Table & seats" },
  { number: 3, label: "Occasion & extras" },
  { number: 4, label: "Your details" },
];

const planLabels: Record<ZoneId, { top: string; bottom: string }> = {
  main: { top: "Open kitchen ↗", bottom: "Street window · Rua da Rosa →" },
  bar: { top: "Back bar · bottles & glassware", bottom: "Main room →" },
  terrace: { top: "Fig tree & string lights", bottom: "Covered & heated when it rains" },
  late: { top: "Record player & listening booth", bottom: "Opens 22:00 · Fridays & Saturdays" },
};

const occasionPlaceholders: Record<OccasionId, string> = {
  none: "",
  birthday: "Whose birthday is it, and how many candles? Anything else we should know?",
  anniversary: "How many years are we celebrating? Any surprise we should help with?",
  "date-night": "Anything that would make the table feel extra special?",
  business: "Company name, whether you need one bill, or anything the team should prepare?",
  celebration: "What are we celebrating? Names, timing or a message for the table…",
};

function validateGuest(name: string, email: string, phone: string): GuestErrors {
  const errors: GuestErrors = {};
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanPhone = phone.trim();

  if (!cleanName) errors.name = "Please tell us who the table is for.";
  else if (cleanName.length < 2) errors.name = "That looks a little short — what should we call you?";

  if (!cleanEmail) errors.email = "We need an email address to send the confirmation to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    errors.email = "That email address doesn’t look quite right.";
  }

  if (cleanPhone && !/^[+()\-\s\d]{7,20}$/.test(cleanPhone)) {
    errors.phone = "That phone number doesn’t look quite right — or leave it blank.";
  }

  return errors;
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "friend";
}

function extrasText(ids: string[]) {
  if (ids.length === 0) return "None";
  return ids
    .map((id) => getAddOn(id)?.label)
    .filter(Boolean)
    .join(", ");
}

interface SummaryProps {
  date: string;
  time: string;
  party: number;
  zoneName: string;
  tableLabel: string;
  seatsText: string;
  occasionLabel: string;
  occasionNote: string;
  addOnIds: string[];
  total: number;
}

function BookingSummary({
  date,
  time,
  party,
  zoneName,
  tableLabel,
  seatsText,
  occasionLabel,
  occasionNote,
  addOnIds,
  total,
}: SummaryProps) {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.summaryHead}>
        <span className={styles.summaryKicker}>Your booking</span>
        <span className={styles.summaryBadge}>Demo</span>
      </div>

      <dl className={styles.summaryList}>
        <div>
          <dt>Date</dt>
          <dd>{date ? formatBookingDate(date) : "—"}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{time || "—"}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>
            {party} {party === 1 ? "guest" : "guests"}
          </dd>
        </div>
        <div>
          <dt>Room</dt>
          <dd>{zoneName}</dd>
        </div>
        <div>
          <dt>Table</dt>
          <dd>{tableLabel}</dd>
        </div>
        <div>
          <dt>Seats</dt>
          <dd>{seatsText}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>
            {occasionLabel}
            {occasionNote ? <span className={styles.summarySub}>“{occasionNote}”</span> : null}
          </dd>
        </div>
        <div>
          <dt>Extras</dt>
          <dd>{extrasText(addOnIds)}</dd>
        </div>
      </dl>

      <div className={styles.summaryTotal}>
        <span>Extras total</span>
        <strong>€{total}</strong>
      </div>
      <p className={styles.summaryFoot}>
        Nothing is charged online. In a live booking, extras are settled at the table on the night.
      </p>
    </div>
  );
}

interface InitialFlowState {
  dateOptions: DateOption[];
  party: number;
  date: string;
  time: string;
  occasion: OccasionId;
  step: Step;
  bookings: DemoBooking[];
}

/**
 * Resolve URL params, the next 21 bookable dates and locally saved demo
 * bookings. Runs once in the browser when the flow mounts, so server and
 * client clocks never disagree and localStorage is only read client-side.
 */
function getInitialFlowState(searchKey: string): InitialFlowState {
  const now = new Date();
  const dateOptions = getDateOptions(now);

  const params = new URLSearchParams(searchKey);
  const partyParam = Number(params.get("party"));
  const party =
    Number.isInteger(partyParam) && partyParam >= 1 && partyParam <= 8 ? partyParam : 2;

  const requestedDate = params.get("date") ?? "";
  const date =
    dateOptions.find((option) => option.iso === requestedDate && option.isOpen)?.iso ??
    getDefaultDateISO(now);

  const times = getTimesForDate(date);
  const requestedTime = params.get("time") ?? "";
  const time = times.includes(requestedTime)
    ? requestedTime
    : times.includes("19:30")
      ? "19:30"
      : (times[0] ?? "19:30");

  const occasion = occasionFromParam(params.get("occasion")) ?? "none";
  const step: Step = params.get("step") === "table" && date && time ? 2 : 1;

  return { dateOptions, party, date, time, occasion, step, bookings: loadBookings() };
}

const emptySubscribe = () => () => {};

export default function BookFlow() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!isClient) {
    return (
      <div className="container">
        <div className={styles.loading} role="status" aria-live="polite">
          Setting the table…
        </div>
      </div>
    );
  }

  /* Remount when the URL query changes so the flow picks up new params. */
  return <BookFlowReady key={searchKey} searchKey={searchKey} />;
}

function BookFlowReady({ searchKey }: { searchKey: string }) {
  const [initial] = useState(() => getInitialFlowState(searchKey));

  const [step, setStep] = useState<Step>(initial.step);
  const [bookings, setBookings] = useState<DemoBooking[]>(initial.bookings);

  const dateOptions = initial.dateOptions;
  const [party, setParty] = useState(initial.party);
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);

  const [zone, setZone] = useState<ZoneId>("main");
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [tableNotice, setTableNotice] = useState("");

  const [occasion, setOccasion] = useState<OccasionId>(initial.occasion);
  const [occasionNote, setOccasionNote] = useState("");
  const [addOnIds, setAddOnIds] = useState<string[]>([]);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [dietary, setDietary] = useState("");
  const [guestErrors, setGuestErrors] = useState<GuestErrors>({});
  const [touched, setTouched] = useState<Partial<Record<GuestField, boolean>>>({});
  const [formError, setFormError] = useState("");

  const [confirmed, setConfirmed] = useState<DemoBooking | null>(null);
  const [bookingListMessage, setBookingListMessage] = useState("");
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousStepRef = useRef<Step>(step);

  /* Move keyboard and screen-reader focus to the new step heading. */
  useEffect(() => {
    if (previousStepRef.current !== step) {
      previousStepRef.current = step;
      stepHeadingRef.current?.focus();
    }
  }, [step]);

  const calendarOptions = dateOptions;

  const lateNight = date ? isLateNight(parseISODate(date)) : false;
  const closed = date ? !isOpenDay(parseISODate(date)) : false;

  const slotsByService = useMemo(() => {
    const list = date ? getTimesForDate(date) : [];
    return {
      Lunch: list.filter((slot) => getSlotService(slot) === "Lunch"),
      Dinner: list.filter((slot) => getSlotService(slot) === "Dinner"),
      Late: list.filter((slot) => getSlotService(slot) === "Late"),
    };
  }, [date]);

  const miniBookings = useMemo(() => toMiniBookings(bookings), [bookings]);

  const zoneAvailability = useMemo(() => {
    const map = {} as Record<ZoneId, ReturnType<typeof getZoneAvailability>>;
    for (const item of zones) {
      map[item.id] = date && time ? getZoneAvailability(item.id, date, time, party, miniBookings) : [];
    }
    return map;
  }, [date, time, party, miniBookings]);

  const activeTables = zoneAvailability[zone] ?? [];
  const selectedAvailability =
    activeTables.find((item) => item.table.id === selectedTableId) ?? null;
  const selectedTable = selectedAvailability?.table ?? null;
  const selectedZone = zones.find((item) => item.id === zone) ?? zones[0];

  const canContinueTable = Boolean(
    selectedAvailability?.selectable && selectedSeats.length === party,
  );

  const extrasTotal = addOnTotal(addOnIds);
  const selectedOccasion = getOccasion(occasion);

  const zoneName = selectedZone.name;
  const tableLabel = selectedTable ? `${selectedTable.label} · ${selectedTable.name}` : "Not chosen yet";
  const seatsText = selectedSeats.length > 0 ? seatsLabel(selectedSeats) : "None yet";

  const clearTable = () => {
    setSelectedTableId(null);
    setSelectedSeats([]);
    setTableNotice("");
  };

  const handleParty = (nextParty: number) => {
    if (nextParty === party) return;
    setParty(nextParty);
    clearTable();
  };

  const handleDate = (iso: string) => {
    const parsed = parseISODate(iso);
    if (!isOpenDay(parsed)) return;
    setDate(iso);
    const times = getTimesForDate(iso);
    let nextTime = time;
    if (!times.includes(nextTime)) {
      nextTime = times.includes("19:30") ? "19:30" : (times[0] ?? "19:30");
      setTime(nextTime);
    }
    if (zone === "late" && !isZoneOpenAt("late", nextTime)) setZone("main");
    clearTable();
  };

  const handleTime = (nextTime: string) => {
    if (nextTime === time) return;
    setTime(nextTime);
    if (zone === "late" && !isZoneOpenAt("late", nextTime)) setZone("main");
    clearTable();
  };

  const handleZone = (nextZone: ZoneId) => {
    if (nextZone === zone) return;
    setZone(nextZone);
    clearTable();
  };

  const handleSelectTable = (tableId: string) => {
    const match = activeTables.find((item) => item.table.id === tableId);
    if (!match) return;
    if (!match.selectable) {
      setTableNotice(`${match.table.label} — ${match.table.name}: ${match.statusLabel}.`);
      return;
    }
    setSelectedTableId(tableId);
    setSelectedSeats([]);
    setTableNotice("");
  };

  const toggleSeat = (seat: number) => {
    if (!selectedAvailability || !selectedAvailability.freeSeats.includes(seat)) return;
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((value) => value !== seat));
      setTableNotice("");
      return;
    }
    if (selectedSeats.length >= party) {
      setTableNotice(
        `You’ve chosen ${party} ${party === 1 ? "seat" : "seats"} — deselect one to swap it for another.`,
      );
      return;
    }
    setTableNotice("");
    setSelectedSeats([...selectedSeats, seat].sort((a, b) => a - b));
  };

  const toggleAddOn = (id: string) => {
    setAddOnIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const canJumpTo = (target: Step) => {
    if (target >= step) return false;
    if (target === 1) return true;
    if (target === 2) return Boolean(date && time);
    if (target === 3 || target === 4) return canContinueTable;
    return false;
  };

  const goToStep = (target: Step) => {
    if (!canJumpTo(target)) return;
    setStep(target);
  };

  const updateGuest = (field: GuestField, value: string) => {
    const nextName = field === "name" ? value : guestName;
    const nextEmail = field === "email" ? value : guestEmail;
    const nextPhone = field === "phone" ? value : guestPhone;

    if (field === "name") setGuestName(value);
    if (field === "email") setGuestEmail(value);
    if (field === "phone") setGuestPhone(value);
    if (formError) setFormError("");

    if (touched[field] || guestErrors[field]) {
      const nextErrors = validateGuest(nextName, nextEmail, nextPhone);
      setGuestErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
  };

  const handleGuestBlur = (field: GuestField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    const nextErrors = validateGuest(guestName, guestEmail, guestPhone);
    setGuestErrors((current) => ({ ...current, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateGuest(guestName, guestEmail, guestPhone);
    setGuestErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true });

    const firstInvalid = (["name", "email", "phone"] as GuestField[]).find(
      (field) => nextErrors[field],
    );
    if (firstInvalid) {
      const element = document.getElementById(`bk-${firstInvalid}`);
      if (element instanceof HTMLElement) element.focus();
      return;
    }

    if (!selectedTable || !selectedAvailability || selectedSeats.length !== party) {
      setFormError("Your table selection is incomplete. Go back to step 2 and pick your seats again.");
      return;
    }

    const booking: DemoBooking = {
      reference: generateBookingReference(date, bookings),
      createdAt: new Date().toISOString(),
      date,
      time,
      party,
      zone,
      tableId: selectedTable.id,
      tableName: selectedTable.name,
      seats: [...selectedSeats],
      occasion,
      occasionNote: occasion === "none" ? "" : occasionNote.trim(),
      addOns: [...addOnIds],
      dietary: dietary.trim(),
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
    };

    const nextBookings = [...bookings, booking];
    saveBookings(nextBookings);
    setBookings(nextBookings);
    setFormError("");
    setConfirmed(booking);
    setBookingListMessage("");
    setCancelTarget(null);
    setStep(5);
  };

  const startAnother = () => {
    setConfirmed(null);
    setStep(1);
    setZone("main");
    setSelectedTableId(null);
    setSelectedSeats([]);
    setTableNotice("");
    setOccasion("none");
    setOccasionNote("");
    setAddOnIds([]);
    setGuestName("");
    setGuestEmail("");
    setGuestPhone("");
    setDietary("");
    setGuestErrors({});
    setTouched({});
    setFormError("");
    setBookingListMessage("");
    setCancelTarget(null);
  };

  const handleDownloadIcs = (booking: DemoBooking) => {
    const ics = buildCalendarFile(booking);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `alder-house-${booking.reference}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const cancelBooking = (reference: string) => {
    const nextBookings = bookings.filter((booking) => booking.reference !== reference);
    saveBookings(nextBookings);
    setBookings(nextBookings);
    setCancelTarget(null);
    setBookingListMessage(
      `Booking ${reference} cancelled — its seats have been released on this device.`,
    );
    if (confirmed?.reference === reference) {
      setConfirmed(null);
      clearTable();
      setStep(2);
    }
  };

  return (
    <div className={styles.flow}>
      <div className="container">
        <p className={styles.demoNote} role="note">
          <Spark className={styles.demoSpark} />
          <span>
            <strong>Demo booking system.</strong> Bookings are stored in this browser only
            &mdash; no real table is reserved, no email is sent and no payment is taken.
          </span>
        </p>

        {step <= 4 ? (
          <nav className={styles.stepper} aria-label="Booking progress">
            <ol className={styles.stepperList}>
              {steps.map((item) => {
                const state = item.number === step ? "current" : item.number < step ? "done" : "todo";
                const canJump = canJumpTo(item.number);
                return (
                  <li key={item.number} className={styles.stepperItem} data-state={state}>
                    {canJump ? (
                      <button
                        type="button"
                        className={styles.stepperBtn}
                        onClick={() => goToStep(item.number)}
                        aria-label={`${item.number} ${item.label} — step ${item.number} of 4, go back to this step`}
                      >
                        <span className={styles.stepperNum} aria-hidden="true">
                          {item.number}
                        </span>{" "}
                        <span className={styles.stepperLabel}>{item.label}</span>
                      </button>
                    ) : (
                      <div
                        className={styles.stepperStatic}
                        aria-current={item.number === step ? "step" : undefined}
                      >
                        <span className={styles.stepperNum} aria-hidden="true">
                          {item.number}
                        </span>
                        <span className={styles.stepperLabel}>{item.label}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        {/* ------------------------------ step 1 ------------------------------ */}
        {step === 1 ? (
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <div className={styles.stepIntro}>
                <span className={styles.stepKicker}>Step 1 of 4 &middot; Party &amp; time</span>
                <h2 ref={stepHeadingRef} tabIndex={-1} className={styles.stepTitle}>
                  When are you coming?
                </h2>
                <p className={styles.stepLead}>
                  Pick a party size, an evening and a sitting. You&rsquo;ll choose your exact
                  table and seats on the next step.
                </p>
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <span className={styles.blockNum} aria-hidden="true">
                    01
                  </span>
                  <h3 className={styles.blockTitle}>How many guests?</h3>
                </div>
                <div className={styles.partyRow} role="group" aria-label="Number of guests">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                    <button
                      key={count}
                      type="button"
                      className={styles.partyBtn}
                      aria-pressed={party === count}
                      aria-label={`${count} ${count === 1 ? "guest" : "guests"}`}
                      onClick={() => handleParty(count)}
                    >
                      {count}
                    </button>
                  ))}
                </div>
                <p className={styles.blockHint}>
                  Up to 8 guests can book online.{" "}
                  <Link href="/occasions#private-hire">Planning for 9 or more? See private hire.</Link>
                </p>
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <span className={styles.blockNum} aria-hidden="true">
                    02
                  </span>
                  <h3 className={styles.blockTitle}>Which evening?</h3>
                </div>
                <div className={styles.dateStrip} role="group" aria-label="Choose a date">
                  {calendarOptions.map((option) => (
                    <button
                      key={option.iso}
                      type="button"
                      className={styles.dateCard}
                      aria-pressed={date === option.iso}
                      disabled={!option.isOpen}
                      aria-label={`${option.weekday} ${option.day} ${option.isOpen ? option.month : "Closed"}${option.isToday ? " Today" : option.isTomorrow ? " Tmrw" : ""}${option.isOpen ? "" : " — closed"}`}
                      onClick={() => handleDate(option.iso)}
                    >
                      <span className={styles.dateWeekday}>{option.weekday}</span>{" "}
                      <span className={styles.dateDay}>{option.day}</span>{" "}
                      <span className={styles.dateMonth}>
                        {option.isOpen ? option.month : "Closed"}
                      </span>
                      {option.isToday ? (
                        <>
                          {" "}
                          <span className={styles.dateTag}>Today</span>
                        </>
                      ) : option.isTomorrow ? (
                        <>
                          {" "}
                          <span className={styles.dateTag}>Tmrw</span>
                        </>
                      ) : null}
                    </button>
                  ))}
                </div>
                <p className={styles.blockHint}>
                  Closed on Mondays. Booking opens 21 days ahead &mdash; today plus the next 20
                  nights.
                </p>
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <span className={styles.blockNum} aria-hidden="true">
                    03
                  </span>
                  <h3 className={styles.blockTitle}>What time?</h3>
                </div>
                <div className={styles.timeGroups}>
                  {(["Lunch", "Dinner", "Late"] as const).map((service) => {
                    const list = slotsByService[service];
                    if (list.length === 0) return null;
                    return (
                      <div key={service} className={styles.timeGroup}>
                        <span className={styles.timeGroupLabel}>
                          {service === "Late" ? "Late — 22:00 onwards" : service}
                        </span>
                        <div className={styles.timeRow} role="group" aria-label={`${service} times`}>
                          {list.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              className={styles.timeBtn}
                              aria-pressed={time === slot}
                              onClick={() => handleTime(slot)}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className={styles.blockHint}>
                  {lateNight
                    ? "Fridays and Saturdays: the kitchen runs late, the Late Room opens at 22:00 and the bar stays open until 02:00."
                    : "The Late Room and sittings from 22:00 are available on Friday and Saturday nights."}
                </p>
              </div>

              <div className={styles.navRow}>
                <span className={styles.navSpacer} aria-hidden="true" />
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => setStep(2)}
                  disabled={!date || closed || !time}
                >
                  Choose a table
                  <ArrowRight />
                </button>
              </div>
            </div>

            <aside className={styles.sideCard} aria-label="Good to know">
              <span className={styles.sideKicker}>Before you book</span>
              <h2 className={styles.sideTitle}>A few things worth knowing.</h2>
              <ul className={styles.sideList}>
                <li>
                  <strong>Open Tuesday to Sunday.</strong> Closed Mondays &mdash; except for private
                  hire.
                </li>
                <li>
                  <strong>Two hours at the table.</strong> Tell us if you plan to stay longer and
                  we&rsquo;ll do our best.
                </li>
                <li>
                  <strong>Up to 8 guests online.</strong> For bigger groups, see{" "}
                  <Link href="/occasions#private-hire">private hire</Link> or{" "}
                  <Link href="/contact">write to us</Link>.
                </li>
                <li>
                  <strong>Late Room &amp; 22:00+ sittings</strong> open on Fridays and Saturdays.
                </li>
                <li>
                  <strong>Allergies, step-free access or a quiet corner?</strong> Add a note or
                  choose the free extras on step 3.
                </li>
              </ul>
              <p className={styles.sideFoot}>
                <Spark className={styles.sideSpark} />
                Bookings made here are saved only in this browser. Cancel any time from the list
                below.
              </p>
            </aside>
          </div>
        ) : null}

        {/* ------------------------------ step 2 ------------------------------ */}
        {step === 2 ? (
          <div className={styles.panel}>
            <div className={styles.stepIntro}>
              <span className={styles.stepKicker}>Step 2 of 4 &middot; Table &amp; seats</span>
              <h2 ref={stepHeadingRef} tabIndex={-1} className={styles.stepTitle}>
                Choose your table &amp; seats.
              </h2>
              <p className={styles.stepLead}>
                Tap a table on the floor plan, then pick exactly {party}{" "}
                {party === 1 ? "seat" : "seats"}. Taken seats reflect this date and time, plus any
                demo bookings you&rsquo;ve already saved on this device.
              </p>
            </div>

            <div className={styles.contextBar}>
              <span className={styles.contextChip}>
                <strong>{party}</strong> {party === 1 ? "guest" : "guests"}
              </span>
              <span className={styles.contextChip}>
                <strong>{formatBookingDateShort(date)}</strong>
              </span>
              <span className={styles.contextChip}>
                <strong>{time}</strong>
              </span>
              <button type="button" className={styles.editLink} onClick={() => setStep(1)}>
                Change party or time
                <ArrowUpRight />
              </button>
            </div>

            <div className={styles.zoneTabs} role="group" aria-label="Choose a room">
              {zones.map((item) => {
                const open = time ? isZoneOpenAt(item.id, time) : false;
                const availableCount = (zoneAvailability[item.id] ?? []).filter(
                  (entry) => entry.selectable,
                ).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.zoneTab}
                    aria-pressed={zone === item.id}
                    disabled={!open}
                    onClick={() => handleZone(item.id)}
                  >
                    <span className={styles.zoneTabName}>{item.name}</span>
                    <span className={styles.zoneTabMeta}>
                      {!open
                        ? item.lateOnly
                          ? "Opens 22:00 Fri & Sat"
                          : "Closed at this sitting"
                        : availableCount === 0
                          ? "No tables for this party"
                          : `${availableCount} ${availableCount === 1 ? "table" : "tables"} available`}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className={styles.zoneDesc}>
              <strong>{selectedZone.name}</strong> &mdash; {selectedZone.description}
            </p>

            {activeTables.every((entry) => !entry.selectable) ? (
              <p className={styles.noTables} role="status">
                No tables in the {selectedZone.name.toLowerCase()} fit {party}{" "}
                {party === 1 ? "guest" : "guests"} at {time}. Try another room, time or party size.
              </p>
            ) : null}

            <div className={styles.zoneStage}>
              <div className={styles.planCol}>
                <div
                  className={styles.floorPlan}
                  role="group"
                  aria-label={`${selectedZone.name} floor plan`}
                  data-zone={zone}
                >
                  <span className={styles.planLabelTop}>{planLabels[zone].top}</span>
                  <span className={styles.planLabelBottom}>{planLabels[zone].bottom}</span>
                  {activeTables.map((entry) => {
                    const { table, selectable, status } = entry;
                    const selected = table.id === selectedTableId;
                    return (
                      <button
                        key={table.id}
                        type="button"
                        className={styles.tableBtn}
                        data-shape={table.shape}
                        data-status={selected ? "selected" : status}
                        style={{ left: `${table.x}%`, top: `${table.y}%` }}
                        disabled={!selectable && !selected}
                        aria-pressed={selected}
                        aria-label={`${table.label} ${table.seats} — ${table.name}, seats ${table.seats}. ${entry.statusLabel}.`}
                        onClick={() => handleSelectTable(table.id)}
                      >
                        <span className={styles.tableBtnLabel}>{table.label}</span>{" "}
                        <span className={styles.tableBtnSeats}>{table.seats}</span>
                      </button>
                    );
                  })}
                </div>
                <div className={styles.planLegend} aria-hidden="true">
                  <span>
                    <i className={styles.planDotFree} /> Available
                  </span>
                  <span>
                    <i className={styles.planDotPicked} /> Selected
                  </span>
                  <span>
                    <i className={styles.planDotOff} /> Not available for this party
                  </span>
                </div>
              </div>

              <div className={styles.pickerCol}>
                {selectedAvailability && selectedTable ? (
                  <div className={styles.picker}>
                    <div className={styles.pickerTop}>
                      <div>
                        <span className={styles.pickerKicker}>
                          {selectedZone.name} &middot; {selectedTable.label}
                        </span>
                        <h3 className={styles.pickerTitle}>{selectedTable.name}</h3>
                        <p className={styles.pickerDesc}>
                          {selectedTable.note} &middot; seats {selectedTable.seats}.
                        </p>
                      </div>
                      <button type="button" className={styles.textBtn} onClick={clearTable}>
                        Change table
                      </button>
                    </div>

                    <div className={styles.seatPickerHead}>
                      <span className={styles.seatCount}>
                        {selectedSeats.length} of {party} {party === 1 ? "seat" : "seats"} selected
                      </span>
                      <span className={styles.seatHint} aria-live="polite">
                        {selectedSeats.length === party
                          ? `${seatsLabel(selectedSeats)} — perfect.`
                          : `Pick ${party - selectedSeats.length} more ${
                              party - selectedSeats.length === 1 ? "seat" : "seats"
                            }.`}
                      </span>
                    </div>

                    <div
                      className={styles.seatRow}
                      data-layout={selectedTable.shape === "counter" ? "counter" : "table"}
                      role="group"
                      aria-label={`Seats at ${selectedTable.name}`}
                    >
                      {Array.from({ length: selectedTable.seats }, (_, index) => index + 1).map(
                        (seat) => {
                          const occupied = selectedAvailability.occupiedSeats.includes(seat);
                          const own = selectedAvailability.ownSeats.includes(seat);
                          const picked = selectedSeats.includes(seat);
                          return (
                            <button
                              key={seat}
                              type="button"
                              className={styles.seatBtn}
                              data-state={occupied ? "taken" : picked ? "picked" : "free"}
                              disabled={occupied}
                              aria-pressed={picked}
                              aria-label={`Seat ${seat} — ${
                                occupied ? (own ? "held by your saved booking" : "taken") : picked ? "selected" : "free"
                              }`}
                              onClick={() => toggleSeat(seat)}
                            >
                              {seat}
                            </button>
                          );
                        },
                      )}
                    </div>

                    <div className={styles.seatLegend} aria-hidden="true">
                      <span>
                        <i className={styles.seatDotFree} /> Free
                      </span>
                      <span>
                        <i className={styles.seatDotPicked} /> Your seats
                      </span>
                      <span>
                        <i className={styles.seatDotTaken} /> Taken
                      </span>
                    </div>

                    {tableNotice ? (
                      <p className={styles.inlineNote} role="status">
                        {tableNotice}
                      </p>
                    ) : null}

                    <p className={styles.pickerNote}>
                      Seats are held for two hours from your booking time. On a live site this
                      plan would show real-time availability from the reservation book.
                    </p>
                  </div>
                ) : (
                  <div className={styles.pickerEmpty}>
                    <span className={styles.pickerKicker}>Floor plan</span>
                    <h3 className={styles.pickerTitle}>Pick a table on the plan.</h3>
                    <p className={styles.pickerDesc}>
                      These are the tables in the {selectedZone.name.toLowerCase()} that fit{" "}
                      {party} {party === 1 ? "guest" : "guests"} at {time}. Tap a table to see
                      which seats are free.
                    </p>
                    <ul className={styles.tableList}>
                      {activeTables.map((entry) => (
                        <li
                          key={entry.table.id}
                          className={styles.tableRow}
                          data-available={entry.selectable ? "true" : "false"}
                        >
                          <span className={styles.tableRowCode}>{entry.table.label}</span>
                          <span className={styles.tableRowInfo}>
                            <strong>{entry.table.name}</strong>
                            <small>
                              {entry.table.note} &middot; seats {entry.table.seats}
                            </small>
                          </span>
                          <span className={styles.tableRowStatus}>{entry.statusLabel}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.navRow}>
              <button type="button" className={styles.ghostBtn} onClick={() => setStep(1)}>
                Back to party &amp; time
              </button>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => setStep(3)}
                disabled={!canContinueTable}
              >
                Continue to occasion
                <ArrowRight />
              </button>
            </div>
          </div>
        ) : null}

        {/* ------------------------------ step 3 ------------------------------ */}
        {step === 3 ? (
          <div className={styles.panel}>
            <div className={styles.stepIntro}>
              <span className={styles.stepKicker}>Step 3 of 4 &middot; Occasion &amp; extras</span>
              <h2 ref={stepHeadingRef} tabIndex={-1} className={styles.stepTitle}>
                Make it an occasion.
              </h2>
              <p className={styles.stepLead}>
                Tell us what we&rsquo;re celebrating and add anything you&rsquo;d like waiting at
                the table. You can skip this step &mdash; a good table needs nothing extra.
              </p>
            </div>

            <div className={styles.extrasGrid}>
              <div className={styles.extrasMain}>
                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>Is it a special occasion?</legend>
                  <div className={styles.occGrid}>
                    {occasionOptions.map((option) => (
                      <label key={option.id} className={styles.occLabel}>
                        <input
                          type="radio"
                          name="booking-occasion"
                          value={option.id}
                          checked={occasion === option.id}
                          onChange={() => setOccasion(option.id)}
                          className={styles.choiceInput}
                        />
                        <span className={styles.occCard}>
                          <strong>{option.label}</strong>
                          <small>{option.note}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {occasion !== "none" ? (
                  <div className={styles.field}>
                    <label htmlFor="bk-occasion-note" className={styles.label}>
                      A note for the team <span className={styles.optional}>Optional</span>
                    </label>
                    <textarea
                      id="bk-occasion-note"
                      className={`${styles.input} ${styles.textarea}`}
                      rows={3}
                      maxLength={300}
                      value={occasionNote}
                      onChange={(event) => setOccasionNote(event.target.value)}
                      placeholder={occasionPlaceholders[occasion]}
                      aria-describedby="bk-occasion-note-hint"
                    />
                    <p id="bk-occasion-note-hint" className={styles.fieldHint}>
                      {occasionNote.length}/300 &middot; Kept between you, the kitchen and the floor
                      team.
                    </p>
                  </div>
                ) : null}

                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>Anything for the table?</legend>
                  <div className={styles.addonList}>
                    {addOns.map((addon) => {
                      const checked = addOnIds.includes(addon.id);
                      return (
                        <label key={addon.id} className={styles.addonLabel}>
                          <input
                            type="checkbox"
                            className={styles.choiceInput}
                            checked={checked}
                            onChange={() => toggleAddOn(addon.id)}
                          />
                          <span className={styles.addonCard}>
                            <span className={styles.addonTop}>
                              <strong>{addon.label}</strong>
                              <span className={styles.addonPrice}>{addon.priceLabel}</span>
                            </span>
                            <small>{addon.note}</small>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              <aside className={styles.asideCol} aria-label="Booking summary">
                <BookingSummary
                  date={date}
                  time={time}
                  party={party}
                  zoneName={zoneName}
                  tableLabel={tableLabel}
                  seatsText={seatsText}
                  occasionLabel={selectedOccasion.label}
                  occasionNote={occasionNote.trim()}
                  addOnIds={addOnIds}
                  total={extrasTotal}
                />
              </aside>
            </div>

            <div className={styles.navRow}>
              <button type="button" className={styles.ghostBtn} onClick={() => setStep(2)}>
                Back to tables
              </button>
              <button type="button" className={styles.primaryBtn} onClick={() => setStep(4)}>
                Continue to your details
                <ArrowRight />
              </button>
            </div>
          </div>
        ) : null}

        {/* ------------------------------ step 4 ------------------------------ */}
        {step === 4 ? (
          <div className={styles.panel}>
            <div className={styles.stepIntro}>
              <span className={styles.stepKicker}>Step 4 of 4 &middot; Your details</span>
              <h2 ref={stepHeadingRef} tabIndex={-1} className={styles.stepTitle}>
                Almost there &mdash; who&rsquo;s the table for?
              </h2>
              <p className={styles.stepLead}>
                We only need a name and email to hold the table. Phone is helpful if the kitchen
                has a question; everything else is optional.
              </p>
            </div>

            <div className={styles.guestGrid}>
              <form
                className={styles.guestForm}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Guest details and demo booking confirmation"
              >
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="bk-name" className={styles.label}>
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="bk-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={styles.input}
                      placeholder="Maya Fernandes"
                      value={guestName}
                      onChange={(event) => updateGuest("name", event.target.value)}
                      onBlur={() => handleGuestBlur("name")}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(guestErrors.name)}
                      aria-describedby={guestErrors.name ? "bk-name-error" : undefined}
                    />
                    {guestErrors.name ? (
                      <p id="bk-name-error" className={styles.error}>
                        {guestErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="bk-email" className={styles.label}>
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="bk-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className={styles.input}
                      placeholder="you@example.com"
                      value={guestEmail}
                      onChange={(event) => updateGuest("email", event.target.value)}
                      onBlur={() => handleGuestBlur("email")}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(guestErrors.email)}
                      aria-describedby={guestErrors.email ? "bk-email-error" : undefined}
                    />
                    {guestErrors.email ? (
                      <p id="bk-email-error" className={styles.error}>
                        {guestErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="bk-phone" className={styles.label}>
                    Phone number <span className={styles.optional}>Optional</span>
                  </label>
                  <input
                    id="bk-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={styles.input}
                    placeholder="+351 912 000 000"
                    value={guestPhone}
                    onChange={(event) => updateGuest("phone", event.target.value)}
                    onBlur={() => handleGuestBlur("phone")}
                    aria-invalid={Boolean(guestErrors.phone)}
                    aria-describedby={
                      guestErrors.phone ? "bk-phone-error" : "bk-phone-hint"
                    }
                  />
                  {guestErrors.phone ? (
                    <p id="bk-phone-error" className={styles.error}>
                      {guestErrors.phone}
                    </p>
                  ) : (
                    <p id="bk-phone-hint" className={styles.fieldHint}>
                      Only used if something changes on the night.
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="bk-dietary" className={styles.label}>
                    Dietary needs &amp; anything else{" "}
                    <span className={styles.optional}>Optional</span>
                  </label>
                  <textarea
                    id="bk-dietary"
                    name="dietary"
                    className={`${styles.input} ${styles.textarea}`}
                    rows={4}
                    maxLength={500}
                    value={dietary}
                    onChange={(event) => setDietary(event.target.value)}
                    placeholder="Allergies, dietary preferences, step-free access, a pram, a dog on the terrace…"
                  />
                </div>

                <p className={styles.formDisclosure} role="note">
                  <strong>This is a demo.</strong> Submitting saves the booking in this browser
                  only. No table is actually reserved, no email is sent and no payment is taken.
                </p>

                {formError ? (
                  <p className={styles.error} role="alert">
                    {formError}
                  </p>
                ) : null}

                <div className={styles.navRow}>
                  <button type="button" className={styles.ghostBtn} onClick={() => setStep(3)}>
                    Back to extras
                  </button>
                  <button type="submit" className={styles.primaryBtn}>
                    Confirm demo booking
                    <ArrowRight />
                  </button>
                </div>
              </form>

              <aside className={styles.asideCol} aria-label="Booking summary">
                <BookingSummary
                  date={date}
                  time={time}
                  party={party}
                  zoneName={zoneName}
                  tableLabel={tableLabel}
                  seatsText={seatsText}
                  occasionLabel={selectedOccasion.label}
                  occasionNote={occasion === "none" ? "" : occasionNote.trim()}
                  addOnIds={addOnIds}
                  total={extrasTotal}
                />
              </aside>
            </div>
          </div>
        ) : null}

        {/* ------------------------------ step 5 ------------------------------ */}
        {step === 5 && confirmed ? (
          <div className={styles.confirmWrap}>
            <div className={styles.confirmCard}>
              <span className={styles.confirmBadge}>
                <Spark className={styles.confirmBadgeIcon} />
                Demo booking confirmed
              </span>
              <h2 ref={stepHeadingRef} tabIndex={-1} className={styles.confirmTitle}>
                Your table is booked, {firstName(confirmed.guestName)}.
              </h2>
              <p className={styles.confirmLead}>
                Reference{" "}
                <strong className={styles.confirmRef}>{confirmed.reference}</strong> &mdash; keep
                it handy. Everything you chose is summarised below.
              </p>

              <dl className={styles.confirmGrid}>
                <div>
                  <dt>When</dt>
                  <dd>
                    {formatBookingDate(confirmed.date)}
                    <br />
                    {confirmed.time} &middot; two-hour sitting
                  </dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>
                    {confirmed.party} {confirmed.party === 1 ? "guest" : "guests"}
                  </dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>
                    {zones.find((item) => item.id === confirmed.zone)?.name ?? confirmed.zone}
                    <br />
                    {confirmed.tableName} &middot; {seatsLabel(confirmed.seats)}
                  </dd>
                </div>
                <div>
                  <dt>Occasion</dt>
                  <dd>
                    {getOccasion(confirmed.occasion).label}
                    {confirmed.occasionNote ? (
                      <>
                        <br />
                        &ldquo;{confirmed.occasionNote}&rdquo;
                      </>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt>Extras</dt>
                  <dd>
                    {extrasText(confirmed.addOns)}
                    {confirmed.addOns.length > 0 ? (
                      <>
                        <br />€{addOnTotal(confirmed.addOns)} payable on the night
                      </>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt>Booked for</dt>
                  <dd>
                    {confirmed.guestName}
                    <br />
                    {confirmed.guestEmail}
                    {confirmed.guestPhone ? (
                      <>
                        <br />
                        {confirmed.guestPhone}
                      </>
                    ) : null}
                  </dd>
                </div>
                {confirmed.dietary ? (
                  <div>
                    <dt>Notes for the team</dt>
                    <dd>{confirmed.dietary}</dd>
                  </div>
                ) : null}
              </dl>

              <div className={styles.confirmActions}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => handleDownloadIcs(confirmed)}
                >
                  Add to calendar (.ics)
                  <ArrowRight />
                </button>
                <button type="button" className={styles.ghostBtn} onClick={startAnother}>
                  Book another table
                </button>
              </div>

              <p className={styles.confirmNote}>
                <strong>Demo only.</strong> No real table is reserved and no payment was taken.
                This booking is saved only in this browser &mdash; cancel it below if plans change.
                For a real table, please contact the venue directly.
              </p>
            </div>
          </div>
        ) : null}

        {/* --------------------------- saved bookings --------------------------- */}
        <section className={styles.saved} aria-labelledby="saved-heading">
          <div className={styles.savedHead}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Your bookings on this device
              </span>
              <h2 id="saved-heading" className={styles.savedTitle}>
                Saved demo bookings.
              </h2>
            </div>
            <p className={styles.savedNote}>
              Kept in this browser&rsquo;s local storage. Cancel a booking to release its seats
              again on the floor plan.
            </p>
          </div>

          {bookingListMessage ? (
            <p className={styles.savedMessage} role="status">
              {bookingListMessage}
            </p>
          ) : null}

          {bookings.length === 0 ? (
            <p className={styles.savedEmpty}>
              Nothing here yet. Once you confirm a booking it will appear here, so you can add it
              to your calendar or cancel it and free the seats.
            </p>
          ) : (
            <ul className={styles.savedList}>
              {[...bookings]
                .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
                .map((booking) => {
                  const bookingZone = zones.find((item) => item.id === booking.zone);
                  const bookingOccasion = getOccasion(booking.occasion);
                  const askingCancel = cancelTarget === booking.reference;
                  return (
                    <li key={booking.reference} className={styles.savedItem}>
                      <div className={styles.savedMain}>
                        <span className={styles.savedRef}>{booking.reference}</span>
                        <h3 className={styles.savedItemTitle}>
                          {formatBookingDateShort(booking.date)} &middot; {booking.time} &middot;{" "}
                          {booking.party} {booking.party === 1 ? "guest" : "guests"}
                        </h3>
                        <p>
                          {bookingZone?.name ?? booking.zone} &middot; {booking.tableName} &middot;{" "}
                          {seatsLabel(booking.seats)}
                        </p>
                        <p>
                          {bookingOccasion.label} &middot; {booking.guestName} &middot;{" "}
                          {booking.guestEmail}
                        </p>
                      </div>
                      <div className={styles.savedActions}>
                        {askingCancel ? (
                          <>
                            <span className={styles.cancelAsk}>Cancel this booking?</span>
                            <button
                              type="button"
                              className={styles.dangerBtn}
                              onClick={() => cancelBooking(booking.reference)}
                            >
                              Yes, cancel it
                            </button>
                            <button
                              type="button"
                              className={styles.ghostBtnSmall}
                              onClick={() => setCancelTarget(null)}
                            >
                              Keep it
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              className={styles.ghostBtnSmall}
                              onClick={() => handleDownloadIcs(booking)}
                            >
                              Add to calendar
                            </button>
                            <button
                              type="button"
                              className={styles.ghostBtnSmall}
                              onClick={() => setCancelTarget(booking.reference)}
                            >
                              Cancel booking
                            </button>
                          </>
                        )}
                      </div>
                    </li>
                  );
                })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
