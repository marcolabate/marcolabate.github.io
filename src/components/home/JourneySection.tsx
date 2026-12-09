'use client';

import { useEffect, useState } from 'react';
import styles from './home.module.css';

type Chapter = {
  id: string;
  period: string;
  org: string;
  scope: string;
  title: string;
  paragraphs: string[];
  takeaway: string;
};

const chapters: ReadonlyArray<Chapter> = [
  {
    id: 'chapter-scale',
    period: '2016–2023',
    org: 'Keywords Studios',
    scope: '100+ titles across PC, console, mobile, and VR',
    title: 'Learning how games fail at scale.',
    paragraphs: [
      'Seven years in a large-scale game QA environment taught me to read a build quickly and methodically. Across more than a hundred PC, console, mobile, and VR projects, I worked through functional passes, compatibility checks, localization verification, and tight release regressions.',
      'Working across so many engines, genres, and submission standards built a practical instinct: notice the smallest break in flow, reproduce it cleanly under pressure, and respect the difference between an isolated quirk and a shipping risk.',
    ],
    takeaway: 'Volume built the discipline. Every pass sharpened my eye for reproducibility and regression coverage.',
  },
  {
    id: 'chapter-embedded',
    period: '2020–Present',
    org: 'DAQA',
    scope: '30+ titles · Embedded DevQA on RuneScape: Dragonwilds',
    title: 'Stepping inside active development.',
    paragraphs: [
      'Through DAQA, my work shifted closer to the player experience and the teams building the game. Across thirty-plus playtesting and focus-testing engagements, including Possessor(s) and Don’t Stop, Girlypop!, I began translating onboarding friction, traversal readability, and controller usability into concrete findings.',
      'Since July 2025, working as Embedded DevQA on RuneScape: Dragonwilds (Jagex) brought that mindset directly into active production across the Kuldra Saga (Fellhollow, Dowdun Reach, Umbral Sands, Scorned Wilderness 1.0, and Luminance) and continuing into 2027: owning PC platform checks (particularly WinGDK) while contributing across all PC storefronts, consoles, combat, UI/UX, and dedicated servers.',
    ],
    takeaway: 'Good embedded QA is not a late gate. It is an ongoing conversation that protects player trust while features are still moving.',
  },
  {
    id: 'chapter-data',
    period: '2023–Present',
    org: 'IBM · Kosmoy · TXT Group',
    scope: 'Enterprise UAT, QA/security/process lead, Oracle SQL, and XML',
    title: 'Verifying beneath the interface.',
    paragraphs: [
      'Alongside game QA, I took on enterprise software consulting across banking, finance, and AI-platform teams for clients including BPER Banca and Edenred. At IBM and TXT Group I designed UAT testbooks and verified backend workflows, while at Kosmoy I built the QA function from scratch and grew into Senior QA, Security Testing & Process Quality Lead.',
      'Checking Oracle SQL tables, PL/SQL states, and XML payloads reinforced a habit I carry back into every game build: an interface saying "success" is only one signal. Real confidence comes from comparing what the user sees with what the underlying system actually stored.',
    ],
    takeaway: 'Combining game-feel intuition with backend data verification lets me isolate faults faster and hand developers cleaner evidence.',
  },
];

export function JourneySection() {
  const [activeId, setActiveId] = useState<string>(chapters[0].id);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const nodes = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: 0.05 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" aria-labelledby="journey-heading" className={styles.journey}>
      <div className={`shell ${styles.journeyGrid}`}>
        <aside className={styles.journeyRail}>
          <h2 id="journey-heading" className="section-heading">
            How ten years of testing shaped my point of view.
          </h2>
          <p className={styles.journeyIntro}>
            My career did not follow a single silo. Each chapter added a different layer to how I investigate defects and communicate risk.
          </p>

          <ol className={styles.railList} aria-label="Career chapters">
            {chapters.map((chapter) => (
              <li key={chapter.id} className={styles.railItem}>
                <a
                  href={`#${chapter.id}`}
                  className={`focus-ring ${styles.railLink}`}
                  data-active={activeId === chapter.id ? 'true' : 'false'}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <span className={styles.railPeriod}>{chapter.period}</span>
                  <span>{chapter.org}</span>
                </a>
              </li>
            ))}
          </ol>

          <p className={styles.railCredentials}>
            Certified in <a className="focus-ring" href="/certifications/">ISTQB® CTFL v4.0 and Game Quality</a>. Read more on the <a className="focus-ring" href="/about/">About page</a>.
          </p>
        </aside>

        <div className={styles.chapterStream}>
          {chapters.map((chapter) => (
            <article key={chapter.id} id={chapter.id} className={styles.chapter}>
              <p className={styles.chapterMeta}>
                <span>{chapter.period}</span>
                <span className={styles.chapterMetaSep} aria-hidden="true">·</span>
                <span>{chapter.org}</span>
                <span className={styles.chapterMetaSep} aria-hidden="true">·</span>
                <span>{chapter.scope}</span>
              </p>
              <h3 className={styles.chapterTitle}>{chapter.title}</h3>
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.chapterBody}>
                  {paragraph}
                </p>
              ))}
              <p className={styles.chapterTakeaway}>{chapter.takeaway}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
