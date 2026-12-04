import Link from "next/link";
import type { ExperienceEntry } from "@/data/experience";
import styles from "./styles/ExperienceSection.module.css";

export default function ExperienceDetails({
  entry,
  idPrefix,
}: {
  entry: ExperienceEntry;
  idPrefix: string;
}) {
  const { details } = entry;
  const technologies = entry.technologies.split(" / ").map((technology) => technology.trim());

  return (
    <>
      <h3 className={styles.detailRole}>{entry.role}</h3>
      <p className={styles.detailMeta}>
        {entry.period} · {entry.location}
      </p>
      <p className={styles.detailSummary}>{entry.summary}</p>

      <section className={styles.technologySummary} aria-labelledby={idPrefix + "-technology-list"}>
        <h3 id={idPrefix + "-technology-list"} className={styles.technologySummaryHeading}>
          Technologies used
        </h3>
        <ul className={styles.totalTechnologies}>
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>

      <section className={styles.detailSection} aria-labelledby={idPrefix + "-background"}>
        <h3 id={idPrefix + "-background"} className={styles.detailHeading}>
          Background and scope
        </h3>
        <div className={styles.paragraphs}>
          {details.background.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className={styles.detailSection} aria-labelledby={idPrefix + "-work"}>
        <h3 id={idPrefix + "-work"} className={styles.detailHeading}>
          Work in detail
        </h3>
        <div className={styles.caseStudies}>
          {details.problems.map((problem, index) => (
            <section
              className={styles.caseStudy}
              aria-labelledby={idPrefix + "-" + problem.id}
              key={problem.id}
            >
              <p className={styles.caseIndex} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h4 id={idPrefix + "-" + problem.id} className={styles.caseTitle}>
                {problem.title}
              </h4>
              <dl className={styles.caseDetails}>
                <dt>The problem</dt>
                <dd>{problem.problem}</dd>
                <dt>My contribution</dt>
                <dd>
                  <ul className={styles.contributions}>
                    {problem.contribution.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </dd>
                <dt>Result</dt>
                <dd>{problem.outcome}</dd>
              </dl>
              <p className={styles.caseTechnologies}>{problem.technologies}</p>
            </section>
          ))}
        </div>
      </section>

      {details.teaching && (
        <section className={styles.detailSection} aria-labelledby={idPrefix + "-teaching"}>
          <h3 id={idPrefix + "-teaching"} className={styles.detailHeading}>
            Teaching assistantships
          </h3>
          <p className={styles.teachingOverview}>{details.teaching.overview}</p>
          {details.teaching.responsibilities && (
            <ul className={styles.contributions}>
              {details.teaching.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          )}
          <ul className={styles.courses}>
            {details.teaching.courses.map((course) => (
              <li key={course.code}>
                <p className={styles.courseCode}>{course.code}</p>
                <h4 className={styles.courseTitle}>{course.title}</h4>
                <p className={styles.courseFocus}>
                  <span>Course focus: </span>{course.focus}
                </p>
                {course.responsibilities && (
                  <ul className={styles.contributions}>
                    {course.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a
            className={styles.detailLink}
            href="https://www.csd.uwo.ca/undergraduate/current/courses/course_outlines_archive.html"
          >
            Western course outlines
          </a>
        </section>
      )}

      <section className={styles.detailSection} aria-labelledby={idPrefix + "-technologies"}>
        <h3 id={idPrefix + "-technologies"} className={styles.detailHeading}>
          Technologies in context
        </h3>
        <dl className={styles.technologyUses}>
          {details.technologyUses.map((technology) => (
            <div key={technology.tools}>
              <dt>{technology.tools}</dt>
              <dd>{technology.purpose}</dd>
            </div>
          ))}
        </dl>
      </section>

      {entry.id === "western" && (
        <Link className={styles.detailLink} href="/research">
          Research, papers, and thesis
        </Link>
      )}
    </>
  );
}
