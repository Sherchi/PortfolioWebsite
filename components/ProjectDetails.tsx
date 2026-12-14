"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { projectDetails, type ProjectId } from "@/data/projectDetails";
import { updateDetailHash, useDetailHash } from "@/hooks/useDetailHash";
import DetailDialog from "./DetailDialog";
import styles from "./styles/ProjectDetails.module.css";

const dialogId = "project-details-dialog";

export function ProjectDetailsButton({
  projectId,
  className,
  children,
}: {
  projectId: ProjectId;
  className?: string;
  children: ReactNode;
}) {
  const hash = useDetailHash();
  const projectHash = "#project-" + projectId;

  return (
    <button
      type="button"
      className={className}
      onClick={() => updateDetailHash(projectHash)}
      aria-haspopup="dialog"
      aria-controls={dialogId}
      aria-expanded={hash === projectHash}
    >
      {children}
    </button>
  );
}

export default function ProjectDetails() {
  const hash = useDetailHash();
  const selected = projectDetails.find((project) => hash === "#project-" + project.id);

  return (
    <DetailDialog
      id={dialogId}
      isOpen={Boolean(selected)}
      onClose={() => updateDetailHash("#work", true)}
      title={selected?.title ?? "Project details"}
      eyebrow={selected?.category}
    >
      {selected && (
        <>
          <p className={styles.role}>{selected.role}</p>
          <p className={styles.summary}>{selected.summary}</p>
          {selected.links && (
            <ul className={styles.links} aria-label="Project links">
              {selected.links.map((link) => (
                <li key={link.href}>
                  <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <figure className={styles.figure}>
            <Image
              src={selected.image.src}
              alt={selected.image.alt}
              width={selected.image.width}
              height={selected.image.height}
              sizes="(max-width: 540px) calc(100vw - 4.5rem), 670px"
              className={styles.image}
            />
            {selected.image.caption && (
              <figcaption className={styles.caption}>{selected.image.caption}</figcaption>
            )}
          </figure>
          {selected.sections.map((section) => (
            <section className={styles.section} key={section.title}>
              <h3 className={styles.heading}>{section.title}</h3>
              {section.description && <p className={styles.description}>{section.description}</p>}
              {section.items && (
                <ul className={styles.list}>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <dl className={styles.technologies}>
            <dt>Technologies</dt>
            <dd>{selected.technologies}</dd>
          </dl>
        </>
      )}
    </DetailDialog>
  );
}
