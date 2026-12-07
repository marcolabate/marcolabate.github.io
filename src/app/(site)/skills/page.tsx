import type { Metadata } from 'next';
import { skillGroups } from '@/data/skills';
import { ClosingBand, PageLead } from '@/components/editorial/EditorialPrimitives';
import { noindexMeta } from '@/lib/site';
import styles from '@/components/case-studies/caseStudies.module.css';

export const metadata: Metadata = noindexMeta({
  title: 'Skills',
  description: 'QA testing capabilities across games and enterprise software.',
  path: '/skills/',
});

export default function SkillsPage() {
  return (
    <>
      <PageLead title="Testing capabilities across games and software." backHref="/about/" backLabel="Back to about">
        <p>Organized around hands-on QA execution, technical data validation, communication, and testing methodologies used in production teams.</p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <div className={styles.gridThree}>
            {skillGroups.map((group) => (
              <article key={group.title} className="surface-panel">
                <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '1rem' }}>
                  {group.title}
                </h2>
                <ul className="editorial-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
