import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/components.module.css";
import NocturneConcept from "@/components/concepts/NocturneConcept";
import PosterConcept from "@/components/concepts/PosterConcept";
import SignalConcept from "@/components/concepts/SignalConcept";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import {
  agency,
  agencyMailto,
  concepts,
  defaultAgencySubject,
  getLiveConcept,
  liveConcepts,
  socialMetadata,
  type Concept,
  type ConceptSlug,
  type LiveConceptSlug,
} from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const conceptComponents: Record<
  LiveConceptSlug,
  ComponentType
> = {
  signal: SignalConcept,
  nocturne: NocturneConcept,
  poster: PosterConcept,
};

/**
 * Sticky chrome shared by the three single-page concept demos. It sits above
 * each concept's own <main> so visitors can hop between directions, return to
 * the comparison page, or reach Abhra Works without losing their place.
 */
function ConceptBar({ current }: { current: ConceptSlug }) {
  const active = concepts.find((concept) => concept.slug === current);
  if (!active) return null;

  return (
    <header className={styles.bar}>
      <div className={styles.barInner}>
        <Link href="/concepts" className={styles.back}>
          <ArrowRight className={styles.backIcon} />
          <span className={styles.backLong}>All concepts</span>
          <span className={styles.backShort}>Concepts</span>
        </Link>

        <nav className={styles.switcher} aria-label="Design concepts">
          {concepts.map((concept) => {
            const isActive = concept.slug === current;
            return (
              <Link
                key={concept.slug}
                href={concept.href}
                className={`${styles.chip} ${isActive ? styles.chipActive : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.chipNum}>{concept.index}</span>
                {concept.name}
              </Link>
            );
          })}
        </nav>

        <p className={styles.compact}>
          <span className={styles.compactNum}>{active.index}</span>
          <span className={styles.compactSlash} aria-hidden="true">
            /
          </span>
          <span className={styles.compactTotal}>04</span>
          <span className={styles.compactSlash} aria-hidden="true">
            ·
          </span>
          <span className={styles.compactName}>{active.name}</span>
        </p>

        <a
          className={styles.barAgency}
          href={agencyMailto(defaultAgencySubject)}
        >
          <span className={styles.agencyLong}>Demo by {agency.name}</span>
          <span className={styles.agencyShort}>{agency.name}</span>
          <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

export function generateStaticParams() {
  return liveConcepts.map((concept) => ({ slug: concept.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = getLiveConcept(slug);

  if (!concept) {
    return { title: "Concept not found" };
  }

  const title = `${concept.name} — Design Concept`;

  return {
    title,
    description: concept.metaDescription,
    alternates: {
      canonical: concept.href,
    },
    ...socialMetadata({
      title,
      description: concept.metaDescription,
      path: concept.href,
    }),
  };
}

export default async function ConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const concept: (Concept & { slug: LiveConceptSlug }) | undefined =
    getLiveConcept(slug);

  if (!concept) notFound();

  const Concept = conceptComponents[concept.slug];

  return (
    <>
      <ConceptBar current={concept.slug} />
      <Concept />
    </>
  );
}
