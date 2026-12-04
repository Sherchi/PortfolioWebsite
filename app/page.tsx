import ExperienceSection from "@/components/ExperienceSection";
import ProjectDetails from "@/components/ProjectDetails";
import ProjectGallery from "@/components/ProjectGallery";
import TechnologyConveyor from "@/components/TechnologyConveyor";
import { experiences } from "@/data/experience";
import { projectPreviews } from "@/data/projectPreviews";
import { technologies } from "@/data/technologies";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page} data-landing-page id="main-content">
      <header className={styles.intro}>
        <p className={styles.kicker}>Software developer · Ontario, Canada</p>

        <div className={styles.introLayout}>
          <div>
            <h1 className={styles.name}>Darwin Liao</h1>
            <p className={styles.lede}>
              I’ve worked on surgical planning software, researched security
              checks for automotive updates, and helped build a website for an
              online gaming community.
            </p>
          </div>

          <aside className={styles.introAside} aria-label="About me">
            <p className={styles.availability}>
              Open to early-career software development roles.
            </p>
            <p className={styles.education}>
              M.Sc. Computer Science
              <br />
              Western University
            </p>
            <div className={styles.introLinks}>
              <a href="/Resume_Darwin.pdf">Résumé</a>
              <a href="https://github.com/Sherchi">GitHub</a>
              <a href="mailto:darwinliao@yahoo.ca">Email</a>
            </div>
          </aside>
        </div>
        <TechnologyConveyor items={technologies} />
      </header>

      <section id="work" aria-labelledby="work-heading" className={styles.work}>
        <div className={styles.sectionHeading}>
          <h2 id="work-heading" className={styles.sectionTitle}>
            Selected work
          </h2>
        </div>

        <ProjectGallery items={projectPreviews} />
      </section>

      <ProjectDetails />

      <ExperienceSection items={experiences} />

      <footer className={styles.contact}>
        <p className={styles.kicker}>Get in touch</p>
        <div className={styles.contactRow}>
          <h2 className={styles.contactTitle}>Have a role in mind?</h2>
          <a className={styles.email} href="mailto:darwinliao@yahoo.ca">
            darwinliao@yahoo.ca
          </a>
        </div>
        <p className={styles.location}>Based in Ontario, Canada.</p>
      </footer>
    </main>
  );
}
