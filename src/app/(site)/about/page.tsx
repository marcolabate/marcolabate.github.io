import { ArrowUpRight, Download } from 'lucide-react';
import { timeline } from '@/data/timeline';
import { certifications } from '@/data/certifications';
import { ClosingBand, PageLead } from '@/components/editorial/EditorialPrimitives';
import { pageMeta, publicCvPath, publicCvDownloadName } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About',
  description:
    'Marco Labate: Senior QA Analyst specializing in embedded Game QA, feature investigation, and regression, with 10+ years across games and software.',
  path: '/about/',
});

export default function AboutPage() {
  const recentFirst = timeline.toReversed();

  return (
    <>
      <PageLead title="Close to development. Clear on risk." backHref="/" backLabel="Back to story">
        <p>
          I am Marco Labate, a Senior QA Analyst based in Italy with over ten years across game testing and enterprise software quality assurance.
        </p>
      </PageLead>

      <section className="page-section">
        <div className="shell editorial-split">
          <div className="prose-stack">
            <h2 className="section-heading">How I work inside a team</h2>
            <p>
              My focus is embedded Game QA: following features while they are still moving, investigating elusive defects, and verifying fixes across neighboring systems. My contribution to RuneScape: Dragonwilds is delivered via DAQA as part of the broader development and QA effort.
            </p>
            <p>
              I do my best work in teams where QA is part of the daily engineering and design conversation. I make observations reproducible, frame blockers through player impact, and keep regression coverage aligned with every build change.
            </p>
            <p>
              Enterprise UAT and SQL validation across banking and finance reinforced that mindset. I look past the visible UI symptom, compare system states directly, and bring evidence that helps developers narrow what to inspect next.
            </p>
            <div style={{ paddingTop: '0.5rem' }}>
              <a href="/projects/runescape-dragonwilds/" className="text-action focus-ring">
                <span>Explore the Dragonwilds case study</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="surface-panel">
            <h3>What teams can expect</h3>
            <ul className="editorial-list" style={{ marginTop: '1rem' }}>
              <li>Reproduction steps with enough state and environment context to act immediately.</li>
              <li>Risk-based coverage shaped by player impact and feature dependencies.</li>
              <li>Clean separation between verified facts, open hypotheses, and recommendations.</li>
              <li>Calm, concise QA updates that surface blockers and residual uncertainty early.</li>
            </ul>
            <div style={{ marginTop: '1.75rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
              <a href={publicCvPath} download={publicCvDownloadName} className="text-action focus-ring">
                <Download size={16} aria-hidden="true" />
                <span>Download public CV (PDF)</span>
              </a>
              <a href="/certifications/" className="text-action-muted focus-ring">
                <span>View verified certifications ({certifications.length})</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="/skills/" className="text-action-muted focus-ring">
                <span>View full QA capabilities</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-section-alt" aria-labelledby="career-history-heading">
        <div className="shell">
          <h2 id="career-history-heading" className="section-heading">
            Career timeline
          </h2>
          <ol
            style={{
              listStyle: 'none',
              margin: '2rem 0 0',
              padding: 0,
              borderTop: '1px solid var(--border)',
            }}
          >
            {recentFirst.map((entry) => (
              <li
                key={entry.org}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
                  gap: '1rem 2rem',
                  paddingBlock: '1.75rem',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <div>
                  <p className="tabular" style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600 }}>
                    {entry.period}
                  </p>
                  <h3 style={{ marginTop: '0.35rem', fontSize: 'var(--text-body)', fontWeight: 700 }}>
                    {entry.org}
                  </h3>
                  <p style={{ marginTop: '0.25rem', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                    {entry.title}
                  </p>
                </div>
                <p className="prose-stack">{entry.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
