import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy, CaseStudyArtifact } from '@/data/caseStudies';
import {
  ClosingBand,
  EditorialTable,
  PageLead,
} from '@/components/editorial/EditorialPrimitives';
import { YouTubeEmbed } from '@/components/ui/YouTubeEmbed';
import styles from './caseStudies.module.css';

const defaultDisclaimer =
  'This is a QA methodology case study based on general QA practice and sanitized hypothetical scenarios. It does not imply access to private builds, internal tools, proprietary documentation, or confidential material.';

function ArtifactView({ artifact }: { artifact: CaseStudyArtifact }) {
  return (
    <section className={styles.storySection} aria-labelledby="artifact-heading">
      <p className={styles.accentLabel}>Sample QA artifact · {artifact.kind}</p>
      <h2 id="artifact-heading" className="section-heading">
        {artifact.title}
      </h2>
      {artifact.intro && (
        <p className="prose-stack" style={{ marginTop: '1rem' }}>
          {artifact.intro}
        </p>
      )}
      {artifact.fields && (
        <div className="surface-panel" style={{ marginTop: '1.5rem' }}>
          <dl className={styles.reportDl} style={{ marginTop: 0, borderTop: 0 }}>
            {artifact.fields.map((field) => (
              <div key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {artifact.columns && artifact.rows && (
        <div style={{ marginTop: '1.5rem' }}>
          <EditorialTable caption={artifact.title} headers={artifact.columns} rows={artifact.rows} />
        </div>
      )}
      {artifact.items && (
        <ul className="editorial-list" style={{ marginTop: '1.5rem' }}>
          {artifact.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {artifact.note && (
        <p className="hairline-callout" style={{ marginTop: '1.5rem' }}>
          {artifact.note}
        </p>
      )}
    </section>
  );
}

export function MethodologyArticleView({ caseStudy }: { caseStudy: CaseStudy }) {
  const disclaimer = caseStudy.disclaimer ?? defaultDisclaimer;

  return (
    <>
      <PageLead
        title={caseStudy.articleTitle ?? caseStudy.title}
        backHref="/case-studies/"
        backLabel="Back to methodology archive"
      >
        <p>{caseStudy.description}</p>
      </PageLead>

      <article className="page-section">
        <div className="shell">
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>
            {caseStudy.kind}
          </p>
          <p className="hairline-callout">{disclaimer}</p>
          <p className="prose-stack" style={{ marginTop: '1.75rem' }}>
            {caseStudy.intro}
          </p>

          {caseStudy.demonstrates && caseStudy.demonstrates.length > 0 && (
            <section className={styles.storySection} aria-labelledby="demonstrates-heading">
              <h2 id="demonstrates-heading" className="section-heading">
                What this demonstrates
              </h2>
              <ul className="editorial-list" style={{ marginTop: '1.25rem', maxWidth: '64ch' }}>
                {caseStudy.demonstrates.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          )}

          {caseStudy.visualQuality && (
            <section id="visual-quality" className={styles.storySection} aria-labelledby="visual-quality-heading">
              <h2 id="visual-quality-heading" className="section-heading">
                Visual quality and gameplay readability
              </h2>
              <p className="prose-stack" style={{ marginTop: '1rem' }}>
                I assess presentation as part of functional Game QA, discussing findings with art, design, and engineering. The goal is to explain what players cannot see, understand, or trust while leaving visual direction with the owning discipline.
              </p>
              <div className={styles.gridThree} style={{ marginTop: '1.75rem' }}>
                {caseStudy.visualQuality.map((item) => (
                  <div key={item.title} className="surface-panel">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={styles.storySection} aria-labelledby="risk-profile-heading">
            <h2 id="risk-profile-heading" className="section-heading">
              Risk profile
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              {caseStudy.riskIntro}
            </p>
            <ul className="editorial-list" style={{ marginTop: '1.25rem', maxWidth: '66ch' }}>
              {caseStudy.risks.map((risk) => (
                <li key={risk.title}>
                  <strong style={{ color: 'var(--text-primary)' }}>{risk.title}:</strong> {risk.body}
                </li>
              ))}
            </ul>
          </section>

          <section id="test-first" className={styles.storySection} aria-labelledby="test-first-heading">
            <h2 id="test-first-heading" className="section-heading">
              What I would test first
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              {caseStudy.testFirstIntro}
            </p>
            <div className="editorial-split" style={{ marginTop: '1.75rem' }}>
              {caseStudy.testFirst.map((area) => (
                <div key={area.title} className="surface-panel">
                  <h3>{area.title}</h3>
                  <dl className={styles.reportDl}>
                    <div>
                      <dt>Why it matters</dt>
                      <dd>{area.whyItMatters}</dd>
                    </div>
                    <div>
                      <dt>What could break</dt>
                      <dd>{area.whatCouldBreak}</dd>
                    </div>
                    <div>
                      <dt>Validation</dt>
                      <dd>{area.validation}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.storySection} aria-labelledby="charters-heading">
            <h2 id="charters-heading" className="section-heading">
              Example QA charters
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              {caseStudy.chartersIntro}
            </p>
            <div className="editorial-split" style={{ marginTop: '1.75rem' }}>
              {caseStudy.charters.map((charter) => (
                <div key={charter.name} className="surface-panel">
                  <h3>{charter.name}</h3>
                  <dl className={styles.reportDl}>
                    <div>
                      <dt>Goal</dt>
                      <dd>{charter.goal}</dd>
                    </div>
                    <div>
                      <dt>Focus</dt>
                      <dd>{charter.focus}</dd>
                    </div>
                    <div>
                      <dt>Potential risks</dt>
                      <dd>{charter.risks}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {caseStudy.artifact && <ArtifactView artifact={caseStudy.artifact} />}

          {caseStudy.referenceMaterial && (
            <section className={styles.storySection} aria-labelledby="reference-heading">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem' }}>
                <h2 id="reference-heading" className="section-heading">
                  {caseStudy.referenceMaterial.heading}
                </h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {caseStudy.referenceMaterial.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-action focus-ring"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
              <p className="prose-stack" style={{ marginTop: '1rem' }}>
                {caseStudy.referenceMaterial.body}
              </p>
              {caseStudy.referenceMaterial.youtube && (
                <div style={{ maxWidth: '52rem' }}>
                  <YouTubeEmbed
                    youtubeId={caseStudy.referenceMaterial.youtube.id}
                    title={caseStudy.referenceMaterial.youtube.title}
                    thumbnailSrc={caseStudy.referenceMaterial.youtube.thumbnailSrc}
                    thumbnailFallbackSrc={caseStudy.referenceMaterial.youtube.thumbnailFallbackSrc}
                    caption={caseStudy.referenceMaterial.youtube.caption}
                  />
                </div>
              )}
            </section>
          )}

          {caseStudy.backgroundMapping && (
            <section className={styles.storySection} aria-labelledby="mapping-heading">
              <h2 id="mapping-heading" className="section-heading">
                {caseStudy.backgroundMapping.title}
              </h2>
              <p className="prose-stack" style={{ marginTop: '1rem' }}>
                {caseStudy.backgroundMapping.body}
              </p>
            </section>
          )}

          <section className={styles.storySection} aria-labelledby="reporting-heading">
            <h2 id="reporting-heading" className="section-heading">
              Reporting and communication
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              {caseStudy.reportingIntro}
            </p>
            <ul className="editorial-list" style={{ marginTop: '1.25rem', maxWidth: '66ch' }}>
              {caseStudy.reportingPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="prose-stack" style={{ marginTop: '1.25rem' }}>
              {caseStudy.reportingClosing}
            </p>
          </section>

          <section className={styles.storySection} aria-labelledby="release-heading">
            <h2 id="release-heading" className="section-heading">
              {caseStudy.releaseTitle}
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              {caseStudy.releaseIntro}
            </p>
            <ul className="editorial-list" style={{ marginTop: '1.25rem', maxWidth: '66ch' }}>
              {caseStudy.releasePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="prose-stack" style={{ marginTop: '1.25rem' }}>
              {caseStudy.releaseClosing}
            </p>
          </section>

          <div style={{ marginTop: '2.5rem' }}>
            <p className="hairline-callout">
              <strong>In summary:</strong> {caseStudy.closing}
            </p>
          </div>
        </div>
      </article>

      <ClosingBand />
    </>
  );
}
