"use client";

import { useId, useState } from "react";
import styles from "./styles/TechnologyConveyor.module.css";

export default function TechnologyConveyor({ items }: { items: string[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const id = useId();

  return (
    <section
      className={styles.section}
      aria-labelledby={id + "-heading"}
      data-paused={isPaused}
      data-expanded={showAll}
    >
      <div className={styles.header}>
        <h2 className={styles.heading} id={id + "-heading"}>Technologies I use</h2>
        <div className={styles.controls}>
          {!showAll && (
            <button
              type="button"
              aria-controls={id + "-list"}
              aria-label={isPaused ? "Resume scrolling technologies" : "Pause scrolling technologies"}
              onClick={() => setIsPaused((paused) => !paused)}
            >
              {isPaused ? "Resume" : "Pause"}
            </button>
          )}
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls={id + "-list"}
            onClick={() => setShowAll((expanded) => !expanded)}
          >
            {showAll ? "Show scrolling list" : "View all"}
          </button>
        </div>
      </div>
      <div className={styles.viewport} id={id + "-list"}>
        <div className={styles.track}>
          <ul className={styles.list}>
            {items.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <ul className={`${styles.list} ${styles.duplicate}`} aria-hidden="true">
            {items.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
