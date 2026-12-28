"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  variant?: "up" | "mask";
  id?: string;
};

export default function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  y = 28,
  variant = "up",
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Mask reveals clip themselves to zero height, so IntersectionObserver
    // never sees them intersect. Measure their layout box instead.
    if (variant === "mask") {
      let revealed = false;

      const cleanup = () => {
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      };

      const reveal = () => {
        if (revealed) return;
        revealed = true;
        node.classList.add("is-inview");
        cleanup();
      };

      const check = () => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.92) reveal();
      };

      check();
      if (!revealed) {
        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
      }

      return cleanup;
    }

    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-inview");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add("is-inview");
            observer.unobserve(node);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [variant]);

  const style = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
  } as CSSProperties;

  const classes = ["reveal", variant === "mask" ? "reveal--mask" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} id={id} className={classes} style={style}>
      {children}
    </Tag>
  );
}
