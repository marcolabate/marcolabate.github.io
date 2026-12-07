import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { workCopy } from '@/data/portfolioV3';
import styles from './home.module.css';

export function WorkShowcase() {
  const [flagship, ...secondary] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className={styles.work}>
      <div className="shell">
        <div className={styles.workHeader}>
          <div>
            <h2 id="work-heading" className="section-heading">
              Selected work across games and enterprise systems.
            </h2>
          </div>
          <p className={styles.workIntro}>
            Four engagements illustrating embedded DevQA, full-progression gameplay testing, UX evaluation, and backend data validation.
          </p>
        </div>

        <article className={styles.flagship}>
          <a href={`/projects/${flagship.slug}/`} className={`focus-ring ${styles.mediaFrame}`} aria-label={`Open ${flagship.title} case study`}>
            <img
              src={flagship.heroImage}
              alt={`${flagship.title} official Steam store header`}
              width={920}
              height={430}
              loading="lazy"
            />
          </a>
          <div className={styles.flagshipBody}>
            <div>
              <p className={styles.projectMeta}>
                {workCopy[flagship.slug].role} · {flagship.attribution}
              </p>
              <h3 className={styles.flagshipTitle}>{flagship.title}</h3>
              <p className={styles.projectSummary}>{workCopy[flagship.slug].proof}</p>
            </div>
            <div className={styles.flagshipAside}>
              <p className={styles.proofLine}>
                1M+ copies sold · 35K+ Steam reviews · Owned WinGDK checks + full PC &amp; console coverage · Early Access through 1.0, live patches, and continuing into 2027 across future updates and expansions.
              </p>
              <a href={`/projects/${flagship.slug}/`} className="text-action focus-ring">
                <span>Read the Dragonwilds case study</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        <div className={styles.duet}>
          {secondary.map((project) => (
            <article key={project.slug} className={styles.projectPanel}>
              <a
                href={`/projects/${project.slug}/`}
                className={`focus-ring ${styles.mediaFrame}`}
                aria-label={`Open ${project.title} case study`}
              >
                <img
                  src={project.heroImage}
                  alt={`${project.title} official Steam store header`}
                  width={920}
                  height={430}
                  loading="lazy"
                />
              </a>
              <div className={styles.panelBody}>
                <p className={styles.projectMeta}>
                  {workCopy[project.slug].role} · {project.attribution}
                </p>
                <h3 className={styles.panelTitle}>{project.title}</h3>
                <p className={styles.projectSummary}>{workCopy[project.slug].proof}</p>
                <div className={styles.panelFooter}>
                  <a href={`/projects/${project.slug}/`} className="text-action focus-ring">
                    <span>Read case study</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <article className={styles.enterpriseBridge}>
          <div>
            <h3 className={styles.enterpriseTitle}>Enterprise software QA and data validation</h3>
            <p className="prose-stack">
              UAT test design, Agile QA process ownership, Oracle SQL and PL/SQL verification, and XML workflow analysis across banking and finance.
            </p>
          </div>
          <p className={styles.enterpriseClients}>
            IBM · Kosmoy · TXT Group · 2023–Present
          </p>
          <a href="/beyond-game-qa/" className="text-action focus-ring">
            <span>Explore enterprise QA</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
