"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import {
  menuCategories,
  type MenuCategory,
  type MenuItem,
} from "@/lib/menu";
import styles from "./menu.module.css";

type Filter = "All" | MenuCategory;

const shapeClass = {
  portrait: styles.shapePortrait,
  landscape: styles.shapeLandscape,
  square: styles.shapeSquare,
} as const;

export default function MenuExplorer({ items }: { items: MenuItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? items
        : items.filter((item) => item.category === filter),
    [filter, items],
  );

  const left = filtered.filter((_, index) => index % 2 === 0);
  const right = filtered.filter((_, index) => index % 2 === 1);

  const countFor = (category: Filter) =>
    category === "All"
      ? items.length
      : items.filter((item) => item.category === category).length;

  const renderCard = (
    item: MenuItem,
    columnIndex: number,
    column: "left" | "right",
  ) => {
    const originalIndex =
      column === "left" ? columnIndex * 2 : columnIndex * 2 + 1;
    const style = {
      "--order": originalIndex,
      order: originalIndex,
    } as CSSProperties;

    return (
      <article key={item.slug} className={styles.card} style={style}>
        <Link
          href={`/menu/${item.slug}`}
          className={styles.cardLink}
          data-cursor="See the dish"
        >
          <div
            className={`${styles.cardImage} ${shapeClass[item.coverShape]}`}
          >
            <Image
              src={item.cover}
              alt=""
              fill
              sizes="(max-width: 760px) 92vw, (max-width: 1400px) 46vw, 640px"
              className={styles.cardCover}
              style={{ objectPosition: item.coverPosition }}
            />
            <span className={styles.cardIndex}>
              {item.index} <span aria-hidden="true">/</span> {item.price}
            </span>
            <span className={styles.cardArrow} aria-hidden="true">
              <ArrowUpRight />
            </span>
          </div>

          <div className={styles.cardMeta}>
            <div className={styles.cardTitleRow}>
              <h2 className={styles.cardTitle}>{item.name}</h2>
              <span className={styles.cardSector}>{item.category}</span>
            </div>
            <div className={styles.cardBottom}>
              <p className={styles.cardTagline}>{item.tagline}</p>
              <p className={styles.cardCats}>{item.format}</p>
            </div>
          </div>
        </Link>
      </article>
    );
  };

  return (
    <section className={styles.browse} aria-label="Menu">
      <div className="container">
        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter menu by kitchen, bar or late"
          >
            {menuCategories.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={[
                    styles.filterButton,
                    active ? styles.filterButtonActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                >
                  {category === "All" ? "Everything" : category}
                  <span className={styles.filterCount}>
                    {String(countFor(category)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <p className={styles.showing} aria-live="polite">
            Showing{" "}
            <strong>{String(filtered.length).padStart(2, "0")}</strong> of{" "}
            {String(items.length).padStart(2, "0")} plates &amp; pours
          </p>
        </div>

        <div className={styles.grid} key={filter}>
          <div className={styles.col}>
            {left.map((item, index) => renderCard(item, index, "left"))}
          </div>
          <div className={`${styles.col} ${styles.colRight}`}>
            {right.map((item, index) => renderCard(item, index, "right"))}
          </div>
        </div>
      </div>
    </section>
  );
}
