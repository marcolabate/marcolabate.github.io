import type { Metadata } from 'next';
import { certifications } from '@/data/certifications';
import { ClosingBand, PageLead } from '@/components/editorial/EditorialPrimitives';
import { noindexMeta } from '@/lib/site';

export const metadata: Metadata = noindexMeta({
  title: 'Certifications',
  description: 'Completed, verified QA certifications held by Marco Labate.',
  path: '/certifications/',
});

export default function CertificationsPage() {
  return (
    <>
      <PageLead title="QA certifications." backHref="/about/" backLabel="Back to about">
        <p>Completed, verified professional certifications. Planned or in-progress exams are intentionally omitted.</p>
      </PageLead>

      <section className="page-section">
        <div className="shell editorial-split">
          {certifications.map((cert) => (
            <article key={cert.id} className="surface-panel">
              <p className="tabular" style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>
                {cert.issuer} · {cert.issuedLabel}
              </p>
              <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.75rem' }}>
                {cert.title}
              </h2>
              <p>{cert.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
