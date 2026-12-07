import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/caseStudies';
import { ClosingBand, PageLead } from '@/components/editorial/EditorialPrimitives';
import { pageMeta } from '@/lib/site';
import styles from '@/components/case-studies/caseStudies.module.css';

export const metadata = pageMeta({
  title: 'Methodology Archive',
  description:
    'Standalone QA methodology notes and applied exercises by Marco Labate, separate from professional project case studies.',
  path: '/case-studies/',
});

export default function CaseStudiesArchivePage() {
  return (
    <>
      <PageLead title="Methodology archive." backHref="/qa-evidence/" backLabel="Back to QA evidence">
        <p>
          Standalone applied exercises and QA methodology notes, kept distinct from credited professional engagements.
        </p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <div className={styles.archiveGrid}>
            {caseStudies.map((study) => (
              <article key={study.slug} className={styles.archiveCard}>
                <p className={styles.archiveMeta}>{study.kind}</p>
                <h2 className={styles.archiveTitle}>{study.title}</h2>
                <p className={styles.archiveBody}>{study.description}</p>
                <div className={styles.archiveFooter}>
                  <a href={`/case-studies/${study.slug}/`} className="text-action focus-ring">
                    <span>Read methodology note</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
