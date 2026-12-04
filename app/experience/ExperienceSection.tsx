"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import type { ExperienceEntry } from "@/data/experience";
import DetailDialog from "@/components/DetailDialog";
import styles from "./styles/ExperienceSection.module.css";

export default function ExperienceSection({ items }: { items: ExperienceEntry[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogId = useId();
  const selected = items.find((item) => item.id === activeId);

  useEffect(() => {
    const syncFromLocation = () => {
      const match = items.find(
        (item) => window.location.hash === "#experience-" + item.id,
      );
      setActiveId(match?.id ?? null);
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, [items]);

  const openDetails = (id: string) => {
    const hash = "#experience-" + id;
    if (window.location.hash !== hash) {
      window.history.pushState(window.history.state, "", hash);
    }
    setActiveId(id);
  };

  const closeDetails = () => {
    window.history.replaceState(window.history.state, "", "#experience");
    setActiveId(null);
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
              aria-expanded={activeId === item.id}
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
      >
        {selected && (
          <>
            <h3 className={styles.detailRole}>{selected.role}</h3>
            <p className={styles.detailMeta}>
              {selected.period} · {selected.location}
            </p>
            <p className={styles.detailSummary}>{selected.summary}</p>

            <h3 className={styles.detailHeading}>My contributions</h3>
            <ul className={styles.contributions}>
              {selected.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>

            <dl className={styles.technologies}>
              <dt>Technologies and areas</dt>
              <dd>{selected.technologies}</dd>
            </dl>

            {selected.id === "western" && (
              <Link className={styles.researchLink} href="/research">
                Research and publications
              </Link>
            )}
          </>
        )}
      </DetailDialog>
    </section>
  );
}
