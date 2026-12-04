"use client";

import { useId } from "react";
import type { ExperienceEntry } from "@/data/experience";
import { updateDetailHash, useDetailHash } from "@/hooks/useDetailHash";
import DetailDialog from "./DetailDialog";
import ExperienceDetails from "./ExperienceDetails";
import styles from "./styles/ExperienceSection.module.css";

export default function ExperienceSection({ items }: { items: ExperienceEntry[] }) {
  const hash = useDetailHash();
  const dialogId = useId();
  const selected = items.find((item) => hash === "#experience-" + item.id);

  const openDetails = (id: string) => {
    updateDetailHash("#experience-" + id);
  };

  const closeDetails = () => {
    updateDetailHash("#experience", true);
  };

  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <div>
        <p className={styles.kicker}>Background</p>
        <h2 id="experience-heading" className={styles.title}>Experience</h2>
        <p className={styles.introduction}>
          Software development, research, and validation.
        </p>
      </div>

      <ul className={styles.list}>
        {items.map((item) => (
          <li
            id={"experience-" + item.id}
            className={styles.entry}
            key={item.id}
          >
            <div className={styles.entryHeading}>
              <h3 className={styles.organization}>{item.organization}</h3>
              <p className={styles.period}>{item.period}</p>
            </div>
            <p className={styles.role}>{item.role}</p>
            <p className={styles.preview}>{item.preview}</p>
            <button
              type="button"
              className={styles.moreButton}
              onClick={() => openDetails(item.id)}
              aria-haspopup="dialog"
              aria-controls={dialogId}
              aria-expanded={selected?.id === item.id}
              aria-label={"See more about my work at " + item.organization}
            >
              See more
            </button>
          </li>
        ))}
      </ul>

      <DetailDialog
        id={dialogId}
        isOpen={Boolean(selected)}
        onClose={closeDetails}
        title={selected?.organization ?? "Experience"}
        eyebrow="Experience"
        size="wide"
      >
        {selected && <ExperienceDetails entry={selected} idPrefix={dialogId} />}
      </DetailDialog>
    </section>
  );
}
