import { softwareQaExperience, softwareQaSections } from '@/data/softwareQa';
import {
  ClosingBand,
  EditorialTable,
  MetadataStrip,
  PageLead,
  StepSequence,
} from '@/components/editorial/EditorialPrimitives';
import { pageMeta } from '@/lib/site';
import styles from '@/components/case-studies/caseStudies.module.css';

export const metadata = pageMeta({
  title: 'Enterprise Software QA',
  description:
    'UAT, security testing (OWASP ZAP), ISO-based process quality, Xray/API automation, Oracle SQL, PL/SQL, and XML across banking, finance, and AI platforms.',
  path: '/beyond-game-qa/',
});

export default function BeyondGameQaPage() {
  return (
    <>
      <PageLead title="Follow the workflow. Verify the data." backHref="/" backLabel="Back to story">
        <p>
          Enterprise software QA strengthens the exact habits I bring back to game development: question state, test boundaries, and compare visible behavior with underlying data.
        </p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <MetadataStrip
            items={[
              { label: 'Industries', value: 'Banking, finance, and AI platforms' },
              { label: 'Roles', value: 'QA Consultant to Senior QA, Security & Process Quality Lead' },
              { label: 'Platforms', value: 'AI platforms, enterprise workflows, mobile, and web' },
              { label: 'Technical checks', value: 'UAT, OWASP ZAP, Xray/API, ISO readiness, SQL, XML' },
            ]}
          />

          <div style={{ marginTop: '3rem' }}>
            <h2 className="section-heading">Consulting engagements</h2>
            <div className={styles.gridThree} style={{ marginTop: '2rem' }}>
              {softwareQaExperience.map((exp) => (
                <article key={exp.companyName} className="surface-panel">
                  <div className={styles.logoRow}>
                    <div className={styles.companyLogoBox}>
                      <img src={exp.logoSrc} alt={exp.logoAlt} loading="lazy" />
                    </div>
                    <span className="tabular" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                      {exp.date}
                    </span>
                  </div>
                  <h3>{exp.companyName}</h3>
                  {exp.roleProgression ? (
                    <ol
                      aria-label={`${exp.companyName} role progression`}
                      style={{
                        listStyle: 'none',
                        margin: '0.35rem 0 0.9rem',
                        padding: '0 0 0 0.85rem',
                        borderLeft: '2px solid var(--accent)',
                        display: 'grid',
                        gap: '0.45rem',
                      }}
                    >
                      {exp.roleProgression.map((step, index) => (
                        <li key={step.title}>
                          <span
                            style={{
                              display: 'block',
                              color: index === 0 ? 'var(--accent)' : 'var(--text-primary)',
                              fontSize: 'var(--text-sm)',
                              fontWeight: 600,
                              lineHeight: 1.3,
                            }}
                          >
                            {step.title}
                          </span>
                          <span
                            className="tabular"
                            style={{
                              display: 'block',
                              color: 'var(--text-muted)',
                              fontSize: 'var(--text-sm)',
                              lineHeight: 1.3,
                            }}
                          >
                            {step.period}
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p style={{ color: 'var(--accent)', fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: '0.75rem' }}>
                      {exp.role}
                    </p>
                  )}
                  <p>{exp.description}</p>
                  <ul className="editorial-list" style={{ marginTop: '1rem' }}>
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section-alt" aria-labelledby="pillars-heading">
        <div className="shell">
          <h2 id="pillars-heading" className="section-heading">
            Four transferable QA pillars
          </h2>
          <div className="editorial-split" style={{ marginTop: '2rem' }}>
            {softwareQaSections.map((sec) => (
              <div key={sec.title} className="surface-panel">
                <h3>{sec.title}</h3>
                <p>{sec.description}</p>
                <ul className="editorial-list" style={{ marginTop: '1rem' }}>
                  {sec.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="worked-uat-heading">
        <div className="shell">
          <h2 id="worked-uat-heading" className="section-heading">
            Invoice processing: a success message is only one signal.
          </h2>
          <p className="hairline-callout" style={{ marginTop: '1.5rem' }}>
            <strong>Illustrative UAT walkthrough:</strong> Reconstructed with dummy data and a generic workflow to demonstrate validation technique. This is not a client incident or confidential record.
          </p>

          <div className="editorial-split" style={{ marginTop: '2rem' }}>
            <div className={`surface-panel ${styles.outcomePanel}`}>
              <h3>Outcome to establish</h3>
              <p>
                Confirm whether an accepted invoice reaches the expected workflow state and persists exactly the intended accounting records without silent corruption.
              </p>
            </div>
            <div className="surface-panel">
              <h3>Quality risk</h3>
              <p>
                Malformed XML, duplicate submissions, or interrupted requests can leave the UI reporting success while downstream financial records diverge.
              </p>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <StepSequence
              steps={[
                'Clarify the business rule',
                'Define valid and edge conditions',
                'Vary valid and malformed XML payloads',
                'Repeat duplicate and interrupted requests',
                'Compare UI, logs, and SQL table states',
                'Verify downstream accounting flows',
              ]}
            />
          </div>

          <div style={{ marginTop: '2rem' }}>
            <EditorialTable
              caption="Reconstructed UAT matrix (dummy data only)"
              headers={['Condition', 'Expected behavior to agree', 'Evidence layers compared']}
              rows={[
                ['Valid invoice', 'One accepted record with exact totals', 'UI result, workflow status, SQL values'],
                ['Malformed XML', 'Clean rejection with zero partial writes', 'Validation error, logs, database record absence'],
                ['Reserved characters and limits', 'Agreed escaping and boundary enforcement', 'Submitted payload vs persisted columns'],
                ['Duplicate submission', 'Idempotent handling with no extra row', 'Reference ID and database row count'],
                ['Interrupted processing', 'Recoverable, consistent workflow state', 'Logs and database snapshot before and after retry'],
              ]}
            />
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
