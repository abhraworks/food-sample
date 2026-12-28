"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { ArrowUpRight } from "@/components/Icons";
import { menuItems } from "@/lib/menu";
import { site } from "@/lib/site";
import styles from "./contact.module.css";

type FieldName =
  | "name"
  | "email"
  | "enquiryType"
  | "dish"
  | "occasion"
  | "partySize"
  | "origin"
  | "message";

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "prepared";
type CopyState = "idle" | "copied" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  enquiryType: "",
  dish: "",
  occasion: "",
  partySize: "",
  origin: "",
  message: "",
};

const requiredFields: FieldName[] = [
  "name",
  "email",
  "enquiryType",
  "message",
];

const enquiryTypes = [
  "A table or general question",
  "Birthday or anniversary",
  "Private hire & buyouts",
  "Large group (9+ guests)",
  "Menu, allergies or access",
  "Press & collaborations",
  "Something else",
];

const occasions = [
  "Just dinner",
  "Birthday",
  "Anniversary or proposal",
  "Date night",
  "Business dinner",
  "Big night or celebration",
  "Private hire",
];

const partySizes = [
  "1–2 guests",
  "3–4 guests",
  "5–8 guests",
  "9–20 guests",
  "20–40 guests",
  "40+ guests",
];

const origins = [
  "A friend or colleague",
  "Walked past on Rua da Rosa",
  "A search",
  "Social media",
  "Editorial or press",
  "Somewhere else",
];

function validateField(field: FieldName, values: FormValues): string {
  const value = values[field].trim();

  switch (field) {
    case "name":
      if (!value) return "Please tell us your name.";
      if (value.length < 2)
        return "That looks a little short — what should we call you?";
      return "";
    case "email":
      if (!value) return "We need an email address to reply to.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return "That email address doesn\u2019t look quite right.";
      }
      return "";
    case "enquiryType":
      if (!value) return "Choose what your message is about.";
      return "";
    case "message":
      if (!value) return "Tell us a little about what you have in mind.";
      if (value.length < 20) {
        return "A few more details will help us reply well (at least 20 characters).";
      }
      if (value.length > 4000)
        return "Please keep your message under 4,000 characters.";
      return "";
    default:
      return "";
  }
}

function buildBrief(values: FormValues) {
  const name = values.name.trim();
  const email = values.email.trim();
  const enquiryType = values.enquiryType.trim();
  const dish = values.dish.trim();
  const occasion = values.occasion.trim();
  const partySize = values.partySize.trim();
  const origin = values.origin.trim();
  const message = values.message.trim();

  const subject = `${enquiryType} — ${name}`;

  const body = [
    `Hi ${site.name},`,
    "",
    message,
    "",
    "—",
    `Name: ${name}`,
    `Email: ${email}`,
    `About: ${enquiryType}`,
    `Occasion: ${occasion || "Not specified"}`,
    `Party size: ${partySize || "Not specified"}`,
    `Dish or drink of interest: ${dish || "Not sure yet"}`,
    `Heard about the house via: ${origin || "Not specified"}`,
  ].join("\n");

  return { subject, body };
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [status, setStatus] = useState<Status>("idle");
  const [brief, setBrief] = useState<{ subject: string; body: string } | null>(
    null,
  );
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.target.name as FieldName;
    const nextValues = { ...values, [field]: event.target.value };
    setValues(nextValues);

    if (status !== "idle") {
      setStatus("idle");
      setCopyState("idle");
    }

    if (touched[field] || errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: validateField(field, nextValues) || undefined,
      }));
    }
  };

  const handleBlur = (
    event: FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.target.name as FieldName;
    if (!requiredFields.includes(field)) return;

    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, values) || undefined,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    for (const field of requiredFields) {
      const message = validateField(field, values);
      if (message) nextErrors[field] = message;
    }

    setTouched({
      name: true,
      email: true,
      enquiryType: true,
      message: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      const firstInvalid = requiredFields.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const element = formRef.current?.elements.namedItem(firstInvalid);
        if (element instanceof HTMLElement) element.focus();
      }
      return;
    }

    setErrors({});
    const nextBrief = buildBrief(values);
    setBrief(nextBrief);
    setStatus("prepared");
    setCopyState("idle");

    const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
      nextBrief.subject,
    )}&body=${encodeURIComponent(nextBrief.body)}`;

    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    if (!brief) return;
    const text = `To: ${site.email}\nSubject: ${brief.subject}\n\n${brief.body}`;

    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  const mailtoHref = brief
    ? `mailto:${site.email}?subject=${encodeURIComponent(
        brief.subject,
      )}&body=${encodeURIComponent(brief.body)}`
    : `mailto:${site.email}`;

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Enquiry form — tables, occasions and private hire"
    >
      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="cf-name" className={styles.label}>
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            className={styles.input}
            placeholder="Maya Fernandes"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
          />
          {errors.name ? (
            <p id="cf-name-error" className={styles.error}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="cf-email" className={styles.label}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={styles.input}
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
          />
          {errors.email ? (
            <p id="cf-email-error" className={styles.error}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="cf-enquiryType" className={styles.label}>
            What&rsquo;s it about? <span aria-hidden="true">*</span>
          </label>
          <div className={styles.selectWrap}>
            <select
              id="cf-enquiryType"
              name="enquiryType"
              className={`${styles.input} ${styles.select}`}
              value={values.enquiryType}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={
                errors.enquiryType ? "cf-enquiryType-error" : undefined
              }
            >
              <option value="" disabled>
                Choose a topic
              </option>
              {enquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          {errors.enquiryType ? (
            <p id="cf-enquiryType-error" className={styles.error}>
              {errors.enquiryType}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="cf-occasion" className={styles.label}>
            The occasion <span className={styles.optional}>Optional</span>
          </label>
          <div className={styles.selectWrap}>
            <select
              id="cf-occasion"
              name="occasion"
              className={`${styles.input} ${styles.select}`}
              value={values.occasion}
              onChange={handleChange}
            >
              <option value="">Not specified yet</option>
              {occasions.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label htmlFor="cf-partySize" className={styles.label}>
            How many guests? <span className={styles.optional}>Optional</span>
          </label>
          <div className={styles.selectWrap}>
            <select
              id="cf-partySize"
              name="partySize"
              className={`${styles.input} ${styles.select}`}
              value={values.partySize}
              onChange={handleChange}
            >
              <option value="">Not sure yet</option>
              {partySizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="cf-dish" className={styles.label}>
            Dish or drink in mind?{" "}
            <span className={styles.optional}>Optional</span>
          </label>
          <div className={styles.selectWrap}>
            <select
              id="cf-dish"
              name="dish"
              className={`${styles.input} ${styles.select}`}
              value={values.dish}
              onChange={handleChange}
            >
              <option value="">No preference yet</option>
              {menuItems.map((item) => (
                <option key={item.slug} value={`${item.name} (${item.category})`}>
                  {item.name} &mdash; {item.category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-origin" className={styles.label}>
          How did you hear about us?{" "}
          <span className={styles.optional}>Optional</span>
        </label>
        <div className={styles.selectWrap}>
          <select
            id="cf-origin"
            name="origin"
            className={`${styles.input} ${styles.select}`}
            value={values.origin}
            onChange={handleChange}
          >
            <option value="">Prefer not to say</option>
            {origins.map((origin) => (
              <option key={origin} value={origin}>
                {origin}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="cf-message" className={styles.label}>
            Tell us a little <span aria-hidden="true">*</span>
          </label>
          <span className={styles.counter} aria-hidden="true">
            {values.message.trim().length} / 4000
          </span>
        </div>
        <textarea
          id="cf-message"
          name="message"
          className={`${styles.input} ${styles.textarea}`}
          placeholder="The date you have in mind, the occasion, anything the kitchen or the floor team should know. A few honest lines are plenty — rough thoughts welcome."
          rows={6}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
        />
        {errors.message ? (
          <p id="cf-message-error" className={styles.error}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className={`pill pill--solid ${styles.submit}`}>
          Prepare my email
          <ArrowUpRight />
        </button>
        <p className={styles.formNote}>
          This form doesn&rsquo;t send or store anything. It opens your email
          app with your message ready to review and send.
        </p>
      </div>

      {status === "prepared" && brief ? (
        <div className={styles.handoff} role="status" aria-live="polite">
          <p className={styles.handoffTitle}>
            Your email app should be opening&hellip;
          </p>
          <p className={styles.handoffText}>
            Nothing has been sent yet. Your message is ready to review in your
            email app &mdash; just hit send from there. If nothing opened, use
            one of the options below.
          </p>
          <div className={styles.handoffActions}>
            <a href={mailtoHref} className={styles.handoffPrimary}>
              Open email app again
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className={styles.handoffSecondary}
              onClick={handleCopy}
            >
              {copyState === "copied" ? "Message copied" : "Copy message"}
            </button>
          </div>
          {copyState === "copied" ? (
            <p className={styles.copyNote}>
              Copied &mdash; paste it into an email to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ) : null}
          {copyState === "error" ? (
            <p className={styles.copyNote}>
              We couldn&rsquo;t copy automatically. You can email us directly at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
