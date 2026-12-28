import type { CSSProperties } from "react";
import styles from "./components.module.css";

type IconProps = {
  className?: string;
};

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 9.5 9.5 2.5M3.75 2.5h5.75v5.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 6h18M13 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 1v13M1.5 9.5 6 14l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Spark({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6 4.6 19.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

type MarqueeProps = {
  items: string[];
  duration?: number;
  label?: string;
};

/**
 * Scrolling band of house highlights. The duplicate group is hidden from
 * assistive technology; reduced-motion visitors get a static wrapped list.
 */
export function Marquee({
  items,
  duration = 36,
  label = "At Alder House",
}: MarqueeProps) {
  const group = (hidden: boolean) => (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className={styles.item} key={item}>
          <span>{item}</span>
          <Spark className={styles.spark} />
        </span>
      ))}
    </div>
  );

  return (
    <section
      className={styles.band}
      aria-label={label}
      style={{ "--duration": `${duration}s` } as CSSProperties}
    >
      <div className={styles.track}>
        {group(false)}
        {group(true)}
      </div>
    </section>
  );
}
