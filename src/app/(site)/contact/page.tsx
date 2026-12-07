import { ArrowUpRight, Download } from 'lucide-react';
import { PageLead } from '@/components/editorial/EditorialPrimitives';
import { pageMeta, publicCvPath, publicCvDownloadName } from '@/lib/site';
import styles from '@/components/case-studies/caseStudies.module.css';

export const metadata = pageMeta({
  title: 'Contact',
  description:
    'Contact Marco Labate for Senior QA Analyst, embedded Game QA, and development QA opportunities. Based in Italy, working remotely.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <PageLead title="Let’s talk about your team." backHref="/" backLabel="Back to story">
        <p>
          Available for Senior QA Analyst, Game QA, and Embedded DevQA roles. Based in Italy, working remotely with international studios and engineering teams.
        </p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <div className={styles.contactGrid}>
            <a href="mailto:contact@marcolabate.games" className={`focus-ring ${styles.contactCard}`}>
              <strong>Email</strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                contact@marcolabate.games
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/marco-labate/"
              target="_blank"
              rel="noopener noreferrer"
              className={`focus-ring ${styles.contactCard}`}
            >
              <strong>LinkedIn</strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                Connect with Marco Labate
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>

            <a
              href={publicCvPath}
              download={publicCvDownloadName}
              className={`focus-ring ${styles.contactCard}`}
            >
              <strong>Public CV</strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                Download PDF résumé
                <Download size={15} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
