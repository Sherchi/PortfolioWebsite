import Image from "next/image";
import Link from "next/link";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectDetails, { ProjectDetailsButton } from "@/components/ProjectDetails";
import TechnologyConveyor from "@/components/TechnologyConveyor";
import { experiences } from "@/data/experience";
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

        <article className={styles.featured}>
          <div className={styles.featuredCopy}>
            <p className={styles.projectMeta}>Research · Automotive security</p>
            <h3 className={styles.featuredTitle}>OTA-Sentinel</h3>
            <p className={styles.projectDeck}>
              A signed update can still contain suspicious files.
            </p>
            <p className={styles.projectDescription}>
              For my master’s research, I built a framework to screen files inside
              automotive software updates using static analysis and unsupervised
              learning. I evaluated it across Linux-based infotainment systems and
              Android Automotive, including how well models transfer between them.
            </p>
            <p className={styles.tools}>
              Python / TensorFlow / scikit-learn
            </p>
            <Link className={styles.projectLink} href="/research">
              Read the research
            </Link>
          </div>

          <figure className={styles.researchFigure}>
            <Image
              src="/projects/ota-sentinel/Pathway.png"
              alt="Automotive update workflow: an OEM signs the update, the vehicle verifies it, and OTA-Sentinel screens its files before continuing or quarantining them."
              width={909}
              height={533}
              sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1240px) 54vw, 640px"
              className={styles.image}
            />
            <figcaption className={styles.caption}>
              Where screening fits: after update verification, before installation.
            </figcaption>
          </figure>
        </article>

        <div className={styles.secondaryWork}>
          <article id="project-intellijoint" className={styles.productProject}>
            <figure className={styles.productFigure}>
              <Image
                src="/Images/IntellijointViewPic.png"
                alt="Intellijoint VIEW showing anatomical landmarks in a surgical planning workflow."
                width={1329}
                height={749}
                sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1240px) 54vw, 640px"
                className={styles.image}
              />
              <figcaption className={styles.caption}>
                Intellijoint VIEW, a preoperative planning application.
              </figcaption>
            </figure>
            <p className={styles.projectMeta}>Professional work · Medical software</p>
            <h3 className={styles.projectTitle}>Intellijoint VIEW</h3>
            <p className={styles.projectDescription}>
              I worked on case sharing, permissions, concurrent access, and API
              protections in a surgical planning application built with React,
              Java, and Spring.
            </p>
            <p className={styles.tools}>React / Java / Spring / SQL</p>
            <ProjectDetailsButton className={styles.projectLink} projectId="intellijoint">
              About my contribution
            </ProjectDetailsButton>
          </article>

          <article id="project-lumi" className={styles.communityProject}>
            <figure className={styles.communityFigure}>
              <Image
                src="/Images/ERWebsite.png"
                alt="Project Lumi’s Coastal Clash event website, with event information and links to the leaderboard and community activities."
                width={823}
                height={720}
                sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1240px) 42vw, 490px"
                className={styles.communityImage}
              />
              <figcaption className={styles.caption}>
                The Coastal Clash event website.
              </figcaption>
            </figure>
            <p className={styles.projectMeta}>Community project · Frontend & deployment</p>
            <h3 className={styles.projectTitle}>Project Lumi</h3>
            <p className={styles.projectDescription}>
              A website for an Eternal Return community event, bringing together
              player rankings, creator profiles, and community missions. I worked
              with developers and event organizers on the frontend, deployment,
              and backend API integration.
            </p>
            <p className={styles.tools}>TypeScript / Next.js / Python / AWS EC2</p>
            <ProjectDetailsButton className={styles.projectLink} projectId="lumi">
              About the project
            </ProjectDetailsButton>
          </article>
        </div>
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
