"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Spark } from "@/components/Icons";
import { primaryNav, site } from "@/lib/site";
import styles from "./components.module.css";

export default function Header() {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 921px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus({ preventScroll: true });
    }, 160);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = [
        menuButtonRef.current,
        ...Array.from(
          menuRef.current?.querySelectorAll<HTMLElement>("a[href], button") ??
            [],
        ),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  };

  return (
    <header
      className={[
        styles.header,
        scrolled ? styles.scrolled : "",
        open ? styles.open : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logo}
          aria-label={`${site.name} — home`}
          onClick={() => closeMenu()}
        >
          <Spark className={styles.logoMark} />
          <span className={styles.logoText}>
            {site.logoFirst} <em>{site.logoSecond}</em>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                styles.navLink,
                isActive(item.href) ? styles.navLinkActive : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/book" className={`pill pill--solid ${styles.cta}`}>
            Book a table
            <ArrowUpRight />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span
              className={[styles.menuIcon, open ? styles.menuIconOpen : ""]
                .filter(Boolean)
                .join(" ")}
              aria-hidden="true"
            >
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          className={styles.menuOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <Spark className={styles.menuStar} />
          <div className={styles.menuInner}>
            <p className={styles.menuLabel}>
              <span className="eyebrow__dot" aria-hidden="true" />
              Explore {site.name}
            </p>

            <nav className={styles.menuNav} aria-label="Mobile">
              {primaryNav.map((item, index) => (
                <div
                  key={item.href}
                  className={styles.menuItem}
                  style={{ "--i": index } as CSSProperties}
                >
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    className={[
                      styles.menuLink,
                      isActive(item.href) ? styles.menuLinkActive : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => closeMenu()}
                  >
                    <span className={styles.menuLinkIndex}>
                      0{index + 1}
                    </span>
                    <span className={styles.menuLinkLabel}>{item.label}</span>
                    <ArrowUpRight className={styles.menuLinkArrow} />
                  </Link>
                </div>
              ))}
            </nav>

            <div className={styles.menuFooter}>
              <div className={styles.menuContact}>
                <span className={styles.menuContactLabel}>
                  Enquiries
                </span>
                <a
                  className={styles.menuEmail}
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </div>
              <p className={styles.menuNote}>
                {site.tagline}. {site.locationLine}.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

/**
 * Bespoke "View" pill that trails the pointer over [data-cursor] targets.
 * Rendered by the site layouts next to the header; hidden on touch devices
 * and when the visitor prefers reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reduceMotion) return;

    let frame = 0;
    let x = -200;
    let y = -200;

    const render = () => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(render);

      const target = event.target;
      const labelled =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-cursor]")
          : null;

      if (labelled) {
        const label = labelled.dataset.cursor || "View";
        const text = cursor.firstElementChild;
        if (text && text.textContent !== label) text.textContent = label;
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
      }
    };

    const onLeave = () => cursor.classList.remove("is-active");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={styles.cursor} aria-hidden="true">
      <span>View</span>
    </div>
  );
}
