/**
 * Demo booking logic for Alder House.
 *
 * Everything here runs in the browser. Availability is generated
 * deterministically from the date, time and seat so the demo behaves like a
 * live floor plan without needing a server or database. Bookings made in the
 * flow are kept in localStorage and release their seats again if cancelled.
 */

export const MAX_ONLINE_PARTY = 8;
export const BOOKING_DAYS_AHEAD = 20;
export const STORAGE_KEY = "alderhouse.bookings.v1";

export type ZoneId = "main" | "bar" | "terrace" | "late";

export interface Zone {
  id: ZoneId;
  name: string;
  tagline: string;
  description: string;
  lateOnly: boolean;
}

export const zones: Zone[] = [
  {
    id: "main",
    name: "Main room",
    tagline: "Candlelit, close to the kitchen",
    description:
      "Warm wood, low pendant lights and the busy edge of the open kitchen. Tables for two by the window, longer tables for friends.",
    lateOnly: false,
  },
  {
    id: "bar",
    name: "Bar counter",
    tagline: "Stools at the marble, facing the bottles",
    description:
      "Best for one or two — a stool at the long marble counter with the bartenders and the full drinks list within arm's reach.",
    lateOnly: false,
  },
  {
    id: "terrace",
    name: "Terrace",
    tagline: "String lights and open air",
    description:
      "A leafy courtyard of small tables under strings of bulbs. Covered and heated when it rains; first to go on a warm night.",
    lateOnly: false,
  },
  {
    id: "late",
    name: "Late room",
    tagline: "Low light, records and last orders",
    description:
      "The back room opens at 22:00 on Fridays and Saturdays: low booths, a record player and a door that stays open until 02:00.",
    lateOnly: true,
  },
];

export type TableShape = "round" | "rect" | "counter";

export interface TableDef {
  id: string;
  zone: ZoneId;
  label: string;
  name: string;
  seats: number;
  shape: TableShape;
  /** Position inside the zone floor plan, as percentages. */
  x: number;
  y: number;
  note: string;
}

export const tables: TableDef[] = [
  // Main room
  { id: "main-window", zone: "main", label: "M1", name: "Window table", seats: 2, shape: "round", x: 20, y: 32, note: "Two by the street window" },
  { id: "main-wall", zone: "main", label: "M2", name: "Wall table", seats: 2, shape: "round", x: 20, y: 72, note: "Two against the green wall" },
  { id: "main-banquette", zone: "main", label: "M3", name: "Banquette four", seats: 4, shape: "rect", x: 50, y: 32, note: "Four on the velvet banquette" },
  { id: "main-kitchen", zone: "main", label: "M4", name: "Kitchen four", seats: 4, shape: "rect", x: 50, y: 72, note: "Four beside the open kitchen" },
  { id: "main-round", zone: "main", label: "M5", name: "Round six", seats: 6, shape: "round", x: 80, y: 32, note: "Six around a round table" },
  { id: "main-long", zone: "main", label: "M6", name: "Long table", seats: 8, shape: "rect", x: 80, y: 72, note: "Eight on the oak long table" },
  // Bar counter — one long counter with eight stools
  { id: "bar-counter", zone: "bar", label: "B", name: "Bar counter", seats: 8, shape: "counter", x: 50, y: 46, note: "Stools 1–8 along the marble" },
  // Terrace
  { id: "terrace-two", zone: "terrace", label: "T1", name: "Terrace two", seats: 2, shape: "round", x: 20, y: 34, note: "Two under the fig tree" },
  { id: "terrace-corner", zone: "terrace", label: "T2", name: "Corner two", seats: 2, shape: "round", x: 20, y: 72, note: "Two in the quiet corner" },
  { id: "terrace-garden", zone: "terrace", label: "T3", name: "Garden four", seats: 4, shape: "rect", x: 52, y: 34, note: "Four facing the garden" },
  { id: "terrace-pergola", zone: "terrace", label: "T4", name: "Pergola six", seats: 6, shape: "round", x: 80, y: 68, note: "Six under the pergola" },
  // Late room
  { id: "late-booth", zone: "late", label: "L1", name: "Booth four", seats: 4, shape: "rect", x: 27, y: 36, note: "Four in a low velvet booth" },
  { id: "late-listening", zone: "late", label: "L2", name: "Listening six", seats: 6, shape: "round", x: 73, y: 36, note: "Six beside the record player" },
  { id: "late-corner", zone: "late", label: "L3", name: "Late corner", seats: 2, shape: "round", x: 50, y: 74, note: "Two in the back corner" },
];

/* --------------------------------- time slots -------------------------------- */

export const timeSlots = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
] as const;

export type TimeSlot = (typeof timeSlots)[number];

export const lunchSlots: string[] = timeSlots.slice(0, 5);
export const dinnerSlots: string[] = timeSlots.slice(5, 14);
export const lateSlots: string[] = timeSlots.slice(14);

export function isLateSlot(time: string) {
  return time >= "22:00";
}

export function getSlotService(time: string): "Lunch" | "Dinner" | "Late" {
  if (lunchSlots.includes(time)) return "Lunch";
  if (lateSlots.includes(time)) return "Late";
  return "Dinner";
}

/* ---------------------------------- dates ---------------------------------- */

export function pad2(value: number) {
  return String(value).padStart(2, "0");
}

/** Local-calendar ISO date (YYYY-MM-DD), safe from UTC off-by-one. */
export function toISODate(date: Date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseISODate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1, 12, 0, 0, 0);
}

export function addDays(date: Date, days: number) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  next.setDate(next.getDate() + days);
  return next;
}

/** Monday is the house day off. */
export function isOpenDay(date: Date) {
  return date.getDay() !== 1;
}

/** Friday and Saturday nights run late, with the Late Room and 22:00+ slots. */
export function isLateNight(date: Date) {
  const day = date.getDay();
  return day === 5 || day === 6;
}

export function getTimesForDate(iso: string): string[] {
  const date = parseISODate(iso);
  if (!isOpenDay(date)) return [];
  return isLateNight(date) ? [...timeSlots] : [...lunchSlots, ...dinnerSlots];
}

export function getNextOpenDate(from = new Date()) {
  let candidate = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12, 0, 0, 0);
  // If it is already very late, start from tomorrow.
  if (from.getHours() >= 23) candidate = addDays(candidate, 1);
  for (let i = 0; i < 10; i++) {
    if (isOpenDay(candidate)) return candidate;
    candidate = addDays(candidate, 1);
  }
  return candidate;
}

export function getDefaultDateISO(from = new Date()) {
  return toISODate(getNextOpenDate(from));
}

export interface DateOption {
  iso: string;
  weekday: string;
  weekdayLong: string;
  day: string;
  month: string;
  isOpen: boolean;
  isToday: boolean;
  isTomorrow: boolean;
}

export function getDateOptions(from = new Date(), count = BOOKING_DAYS_AHEAD + 1): DateOption[] {
  const today = toISODate(from);
  const tomorrow = toISODate(addDays(from, 1));
  const options: DateOption[] = [];
  for (let i = 0; i < count; i++) {
    const date = addDays(from, i);
    const iso = toISODate(date);
    options.push({
      iso,
      weekday: new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(date),
      weekdayLong: new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(date),
      day: pad2(date.getDate()),
      month: new Intl.DateTimeFormat("en-GB", { month: "short" }).format(date),
      isOpen: isOpenDay(date),
      isToday: iso === today,
      isTomorrow: iso === tomorrow,
    });
  }
  return options;
}

export function formatBookingDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parseISODate(iso));
}

export function formatBookingDateShort(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parseISODate(iso));
}

/* ------------------------------- occasions -------------------------------- */

export type OccasionId = "none" | "birthday" | "anniversary" | "date-night" | "business" | "celebration";

export interface OccasionOption {
  id: OccasionId;
  label: string;
  note: string;
}

export const occasionOptions: OccasionOption[] = [
  { id: "none", label: "Just dinner", note: "No occasion — just a good table." },
  { id: "birthday", label: "Birthday", note: "Candles, a cake and a chorus." },
  { id: "anniversary", label: "Anniversary", note: "A quiet corner and something chilled." },
  { id: "date-night", label: "Date night", note: "Two, candlelight, no rush." },
  { id: "business", label: "Business dinner", note: "Calm table, one bill, easy acoustics." },
  { id: "celebration", label: "Other celebration", note: "Engagement, new job, graduation, Tuesday." },
];

export function getOccasion(id: string): OccasionOption {
  return occasionOptions.find((item) => item.id === id) ?? occasionOptions[0];
}

export function occasionFromParam(value: string | null | undefined): OccasionId | null {
  if (!value) return null;
  const match = occasionOptions.find((item) => item.id === value.toLowerCase());
  return match ? match.id : null;
}

export interface AddOn {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
  note: string;
}

export const addOns: AddOn[] = [
  {
    id: "sparkling-toast",
    label: "Sparkling toast",
    price: 28,
    priceLabel: "€28",
    note: "A chilled bottle of Portuguese sparkling wine, poured as you sit.",
  },
  {
    id: "celebration-cake",
    label: "Celebration cake",
    price: 32,
    priceLabel: "€32",
    note: "Burnt honey cake with crème fraîche, brought out with candles.",
  },
  {
    id: "table-flowers",
    label: "Flowers on the table",
    price: 22,
    priceLabel: "€22",
    note: "A small seasonal arrangement from our neighbours at Flor da Rosa.",
  },
  {
    id: "quiet-corner",
    label: "Quiet corner",
    price: 0,
    priceLabel: "Free",
    note: "We'll seat you away from the speakers and the door where we can.",
  },
  {
    id: "step-free",
    label: "Step-free route",
    price: 0,
    priceLabel: "Free",
    note: "Step-free entry, an accessible table and room for a wheelchair or pram.",
  },
];

export function getAddOn(id: string) {
  return addOns.find((item) => item.id === id);
}

/* ------------------------------- availability ------------------------------- */

function hashString(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function hashUnit(value: string) {
  let hash = hashString(value);
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 2246822507);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 3266489909);
  hash ^= hash >>> 16;
  return (hash >>> 0) / 4294967296;
}

export function tableFitsParty(table: TableDef, party: number) {
  if (table.zone === "bar") return party <= 2;
  return table.seats >= party && table.seats - party <= 2;
}

export function isZoneOpenAt(zoneId: ZoneId, time: string) {
  const zone = zones.find((item) => item.id === zoneId);
  if (!zone) return false;
  return zone.lateOnly ? isLateSlot(time) : true;
}

export interface MiniBooking {
  date: string;
  time: string;
  tableId: string;
  seats: number[];
}

export interface TableAvailability {
  table: TableDef;
  fits: boolean;
  zoneOpen: boolean;
  freeSeats: number[];
  occupiedSeats: number[];
  /** Free seats held by the guest's own saved demo bookings. */
  ownSeats: number[];
  selectable: boolean;
  status: "available" | "full" | "too-small" | "too-large" | "zone-closed";
  statusLabel: string;
}

/**
 * Seat-by-seat availability for a table. "House" seats are deterministic per
 * date/time, and locally saved demo bookings also block their selected seats.
 */
export function getTableAvailability(
  table: TableDef,
  date: string,
  time: string,
  party: number,
  bookings: MiniBooking[] = [],
): TableAvailability {
  const zoneOpen = isZoneOpenAt(table.zone, time);
  const fits = tableFitsParty(table, party);

  const service = getSlotService(time);
  const dateObj = parseISODate(date);
  // Tuned so a typical evening always has a good spread of tables while
  // prime Friday/Saturday sittings still feel convincingly busy.
  let rate = service === "Lunch" ? 0.12 : service === "Dinner" ? 0.18 : 0.15;
  if (service === "Dinner" && time >= "19:30" && time <= "21:00") rate += 0.05;
  if (isLateNight(dateObj) && service === "Dinner") rate += 0.03;
  if (table.seats === 2 && table.zone === "main") rate += 0.05;
  if (table.seats >= 6) rate -= 0.03;
  if (table.zone === "late") rate -= 0.02;
  rate = Math.max(0.05, Math.min(0.36, rate));

  const heldByOwn = new Set<number>();
  for (const booking of bookings) {
    if (booking.date === date && booking.time === time && booking.tableId === table.id) {
      booking.seats.forEach((seat) => heldByOwn.add(seat));
    }
  }

  const freeSeats: number[] = [];
  const occupiedSeats: number[] = [];
  const ownSeats: number[] = [];
  for (let seat = 1; seat <= table.seats; seat++) {
    const heldByHouse = hashUnit(`${date}|${time}|${table.id}|${seat}`) < rate;
    if (heldByHouse || heldByOwn.has(seat)) {
      occupiedSeats.push(seat);
      if (heldByOwn.has(seat) && !heldByHouse) ownSeats.push(seat);
    } else {
      freeSeats.push(seat);
    }
  }

  let status: TableAvailability["status"] = "available";
  let statusLabel = `${freeSeats.length} ${freeSeats.length === 1 ? "seat" : "seats"} free`;

  if (!zoneOpen) {
    status = "zone-closed";
    statusLabel = table.zone === "late" ? "Opens at 22:00, Fri & Sat" : "Closed at this sitting";
  } else if (!fits) {
    status = table.seats < party ? "too-small" : "too-large";
    statusLabel = table.seats < party ? `Seats ${table.seats} — too small for ${party}` : `Seats ${table.seats} — best for a smaller group`;
  } else if (freeSeats.length < party) {
    status = "full";
    statusLabel =
      freeSeats.length === 0
        ? "Fully booked at this sitting"
        : `Only ${freeSeats.length} ${freeSeats.length === 1 ? "seat" : "seats"} left — needs ${party}`;
  }

  return {
    table,
    fits,
    zoneOpen,
    freeSeats,
    occupiedSeats,
    ownSeats,
    selectable: status === "available",
    status,
    statusLabel,
  };
}

export function getZoneAvailability(
  zoneId: ZoneId,
  date: string,
  time: string,
  party: number,
  bookings: MiniBooking[] = [],
) {
  return tables
    .filter((table) => table.zone === zoneId)
    .map((table) => getTableAvailability(table, date, time, party, bookings));
}

export function getTableById(id: string) {
  return tables.find((table) => table.id === id);
}

export function seatsLabel(seats: number[]) {
  if (seats.length === 0) return "No seats selected";
  if (seats.length === 1) return `Seat ${seats[0]}`;
  return `Seats ${seats.join(", ")}`;
}

/* ------------------------------- demo bookings ------------------------------ */

export interface DemoBooking {
  reference: string;
  createdAt: string;
  date: string;
  time: string;
  party: number;
  zone: ZoneId;
  tableId: string;
  tableName: string;
  seats: number[];
  occasion: OccasionId;
  occasionNote: string;
  addOns: string[];
  dietary: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
}

function randomToken(length = 4) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let token = "";
  const values = new Uint32Array(length);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(values);
    for (let i = 0; i < length; i++) token += alphabet[values[i] % alphabet.length];
  } else {
    for (let i = 0; i < length; i++) token += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return token;
}

export function generateBookingReference(dateISO: string, existing: DemoBooking[] = []) {
  const datePart = dateISO.slice(2).replace(/-/g, "");
  for (let attempt = 0; attempt < 12; attempt++) {
    const reference = `AH-${datePart}-${randomToken(4)}`;
    if (!existing.some((booking) => booking.reference === reference)) return reference;
  }
  return `AH-${datePart}-${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

export function toMiniBookings(bookings: DemoBooking[]): MiniBooking[] {
  return bookings.map(({ date, time, tableId, seats }) => ({ date, time, tableId, seats }));
}

export function isDemoBooking(value: unknown): value is DemoBooking {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<DemoBooking>;
  return (
    typeof candidate.reference === "string" &&
    typeof candidate.date === "string" &&
    typeof candidate.time === "string" &&
    typeof candidate.party === "number" &&
    typeof candidate.tableId === "string" &&
    Array.isArray(candidate.seats)
  );
}

export function loadBookings(): DemoBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDemoBooking);
  } catch {
    return [];
  }
}

export function saveBookings(bookings: DemoBooking[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Private mode or full storage — the demo still works for this session.
  }
}

export function addOnTotal(ids: string[]) {
  return ids.reduce((total, id) => total + (getAddOn(id)?.price ?? 0), 0);
}

export function addOnsSummary(ids: string[]) {
  if (ids.length === 0) return "None";
  return ids
    .map((id) => {
      const item = getAddOn(id);
      return item ? `${item.label} (${item.priceLabel})` : id;
    })
    .join(", ");
}

/* ------------------------------ calendar file ------------------------------ */

function icsEscape(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function icsDateTime(dateISO: string, time: string, addMinutes = 0) {
  const [year, month, day] = dateISO.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const value = new Date(year, month - 1, day, hour, minute + addMinutes, 0, 0);
  return `${value.getFullYear()}${pad2(value.getMonth() + 1)}${pad2(value.getDate())}T${pad2(value.getHours())}${pad2(value.getMinutes())}00`;
}

function icsStamp(date = new Date()) {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`;
}

export function buildCalendarFile(booking: DemoBooking) {
  const zone = zones.find((item) => item.id === booking.zone);
  const occasion = getOccasion(booking.occasion);
  const description = [
    `Demo table booking ${booking.reference} at Alder House.`,
    `Table: ${booking.tableName} (${zone?.name ?? booking.zone}), ${seatsLabel(booking.seats)}.`,
    `Occasion: ${occasion.label}${booking.occasionNote ? ` — ${booking.occasionNote}` : ""}.`,
    `Extras: ${addOnsSummary(booking.addOns)}.`,
    booking.dietary ? `Notes: ${booking.dietary}.` : "",
    "This is a demonstration booking. No table is reserved and no payment was taken.",
  ]
    .filter(Boolean)
    .join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Alder House//Demo Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@alderhouse.example`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART:${icsDateTime(booking.date, booking.time)}`,
    `DTEND:${icsDateTime(booking.date, booking.time, 120)}`,
    `SUMMARY:${icsEscape(`Table for ${booking.party} at Alder House (demo)`)}`,
    `LOCATION:${icsEscape("Alder House, 14 Rua da Rosa, Príncipe Real, Lisbon")}`,
    `DESCRIPTION:${icsEscape(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}
