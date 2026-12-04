import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  mastersResearch,
  researchPapers,
  undergraduateResearch,
} from "@/data/research";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Research | Darwin Liao",
  description:
    "Master's research in automotive OTA security, conference papers, and an undergraduate retrieval-augmented generation project by Darwin Liao.",
};

export default function ResearchPage() {
  return (
    <main className={styles.page} data-research-page id="main-content">
      <header className={styles.intro}>
        <p className={styles.kicker}>Western University · Selected research</p>
        <div className={styles.introLayout}>
          <div>
            <h1 className={styles.title}>Research</h1>
            <p className={styles.lede}>
              My work spans automotive software-update security, anomaly
              detection, and retrieval-augmented generation.
            </p>
          </div>
          <nav className={styles.contents} aria-label="Research sections">
            <p className={styles.contentsLabel}>On this page</p>
            <a href="#masters-research">Master’s research</a>
            <a href="#papers">Conference papers</a>
            <a href="#undergraduate-research">Undergraduate research</a>
          </nav>
        </div>
      </header>

      <section
        id="masters-research"
        className={styles.section}
        aria-labelledby="masters-heading"
      >
        <div className={styles.sectionLabel}>
          <p>Master’s research</p>
          <p>Automotive security · 2026</p>
        </div>
        <div className={styles.mastersLayout}>
          <div>
            <p className={styles.kicker}>M.Sc. Computer Science</p>
            <h2 id="masters-heading" className={styles.studyTitle}>
              {mastersResearch.name}
            </h2>
            <p className={styles.summary}>{mastersResearch.summary}</p>
            <p className={styles.description}>{mastersResearch.context}</p>
          </div>
          <figure className={styles.figure}>
            <Image
              src="/projects/ota-sentinel/Pathway.png"
              alt="OTA-Sentinel screens update files after OTA verification and before an update continues or is quarantined."
              width={909}
              height={533}
              sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1240px) 54vw, 640px"
              className={styles.image}
            />
            <figcaption className={styles.caption}>
              Content screening after update verification, before installation.
            </figcaption>
          </figure>
        </div>
        <dl className={styles.approaches}>
          {mastersResearch.approaches.map((approach) => (
            <div key={approach.label}>
              <dt>{approach.label}</dt>
              <dd>{approach.description}</dd>
            </div>
          ))}
        </dl>
        <aside className={styles.finding} aria-label="Main research finding">
          <p className={styles.kicker}>Main finding</p>
          <p>{mastersResearch.takeaway}</p>
        </aside>
        <div className={styles.thesis}>
          <div>
            <p className={styles.kicker}>Master’s thesis</p>
            <h3 className={styles.thesisTitle}>{mastersResearch.thesisTitle}</h3>
            <p className={styles.supervisor}>
              Supervisor: {mastersResearch.supervisor}
            </p>
          </div>
          <a className={styles.action} href={mastersResearch.thesisHref}>
            Read the thesis (PDF)
          </a>
        </div>
      </section>

      <section
        id="papers"
        className={styles.section}
        aria-labelledby="papers-heading"
      >
        <div className={styles.sectionHeading}>
          <h2 id="papers-heading" className={styles.sectionTitle}>
            Conference papers
          </h2>
          <p className={styles.sectionMeta}>2025–2026</p>
        </div>
        <ol className={styles.papers}>
          {researchPapers.map((paper) => (
            <li className={styles.paper} id={"paper-" + paper.id} key={paper.id}>
              <div className={styles.paperDate}>
                <p className={styles.paperYear}>{paper.year}</p>
                <p className={styles.paperShortVenue}>{paper.shortVenue}</p>
              </div>
              <article>
                <h3 className={styles.paperTitle}>{paper.title}</h3>
                <p className={styles.authors}>{paper.authors}</p>
                <p className={styles.venue}>{paper.venue}</p>
                <p className={styles.paperSummary}>{paper.summary}</p>
                <a className={styles.action} href={paper.href}>
                  {paper.linkLabel}
                </a>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="undergraduate-research"
        className={styles.section}
        aria-labelledby="undergraduate-heading"
      >
        <div className={styles.sectionLabel}>
          <p>Undergraduate research</p>
          <p>Information retrieval</p>
        </div>
        <div className={styles.undergraduateLayout}>
          <div>
            <p className={styles.kicker}>B.Sc. Computer Science · Western University</p>
            <h2 id="undergraduate-heading" className={styles.undergraduateTitle}>
              {undergraduateResearch.title}
            </h2>
            <p className={styles.summary}>{undergraduateResearch.summary}</p>
            <p className={styles.description}>{undergraduateResearch.context}</p>
            <p className={styles.technologies}>{undergraduateResearch.technologies}</p>
            <a className={styles.action} href={undergraduateResearch.repositoryHref}>
              View the source code
            </a>
          </div>
          <div>
            <dl className={styles.metrics}>
              {undergraduateResearch.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
            <ol className={styles.workList}>
              {undergraduateResearch.work.map((item, index) => (
                <li key={item.title}>
                  <span className={styles.workIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <footer className={styles.contact}>
        <div>
          <p className={styles.kicker}>Get in touch</p>
          <h2 className={styles.contactTitle}>Have a question about the work?</h2>
          <a href="mailto:darwinliao@yahoo.ca">darwinliao@yahoo.ca</a>
        </div>
        <Link href="/">Back to home</Link>
      </footer>
    </main>
  );
}
