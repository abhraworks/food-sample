import type { ConceptSlug } from "@/lib/site";
import styles from "./components.module.css";

/**
 * Decorative in-page poster for each design direction. Sized with container
 * query units so one component works as a small home-page tile and as a large
 * preview on the concepts index. Always paired with real text nearby, so it is
 * hidden from assistive technology.
 */
export default function ConceptPreview({ slug }: { slug: ConceptSlug }) {
  if (slug === "editorial") {
    return (
      <div
        className={`${styles.preview} ${styles.editorial}`}
        aria-hidden="true"
      >
        <span className={styles.edKicker}>Bar, kitchen &amp; late rooms</span>
        <p className={styles.edTitle}>
          Come for <em>dinner.</em> Stay for <em>the night.</em>
        </p>
        <div className={styles.edFoot}>
          <span className={styles.edRule} />
          <span>Est. 2016</span>
          <span>Príncipe Real, Lisbon</span>
        </div>
      </div>
    );
  }

  if (slug === "signal") {
    return (
      <div
        className={`${styles.preview} ${styles.signal}`}
        aria-hidden="true"
      >
        <div className={styles.sigTop}>
          <span className={styles.sigBrand}>
            <span className={styles.sigMark} />
            Alder House
          </span>
          <span className={styles.sigTag}>02 — Signal</span>
        </div>
        <p className={styles.sigTitle}>
          Clear plates,
          <br />
          <span className={styles.sigHighlight}>sharply</span> poured.
        </p>
        <div className={styles.sigTiles}>
          <span className={`${styles.sigTile} ${styles.sigTileBlue}`}>
            08
            <br />
            plates &amp; pours
          </span>
          <span className={`${styles.sigTile} ${styles.sigTileLime}`}>
            Kitchen
            <br />
            Bar
            <br />
            Late
          </span>
          <span className={`${styles.sigTile} ${styles.sigTileInk}`}>
            Est.
            <br />
            2016
          </span>
        </div>
      </div>
    );
  }

  if (slug === "nocturne") {
    return (
      <div
        className={`${styles.preview} ${styles.nocturne}`}
        aria-hidden="true"
      >
        <span className={styles.nocMoon} />
        <div className={styles.nocTop}>
          <span className={styles.nocBrand}>
            Alder <em>House</em>
          </span>
          <span className={styles.nocTag}>03 — Nocturne</span>
        </div>
        <p className={styles.nocTitle}>
          Made for the <em>afterglow.</em>
        </p>
        <div className={styles.nocFoot}>
          <span>Kitchen · Bar · Late room</span>
          <span>Lisbon</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.preview} ${styles.poster}`} aria-hidden="true">
      <span className={styles.posStar}>★</span>
      <p className={styles.posTitle}>
        Small
        <br />
        House.
        <br />
        <span className={styles.posLoud}>Loud</span> flavour.
      </p>
      <div className={styles.posFoot}>
        <span>04 — Poster</span>
        <span>Alder★House</span>
      </div>
    </div>
  );
}
