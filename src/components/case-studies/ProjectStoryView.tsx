import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/project';
import {
  dragonUpdateSlides,
  gameplayStills,
  projectRolePillars,
  workCopy,
} from '@/data/portfolioV3';
import {
  ClosingBand,
  MetadataStrip,
  PageLead,
} from '@/components/editorial/EditorialPrimitives';
import { YouTubeEmbed } from '@/components/ui/YouTubeEmbed';
import { UpdateShowcaseCarousel } from './UpdateShowcaseCarousel';
import styles from './caseStudies.module.css';

export function ProjectStoryView({ project }: { project: Project }) {
  const isFlagship = project.slug === 'runescape-dragonwilds';
  const copy = workCopy[project.slug];
  const pillars = projectRolePillars[project.slug] ?? [];

  const metadata = [
    { label: 'Role', value: copy.role },
    {
      label: 'Period',
      value: isFlagship
        ? 'Jul 2025 – Present (continuing into 2027)'
        : project.slug === 'possessors'
          ? '2024 – 2025'
          : '2025 – 2026',
    },
    {
      label: 'Platforms',
      value: isFlagship
        ? 'PC ownership (WinGDK) + all PC storefronts & consoles'
        : project.slug === 'possessors'
          ? 'PC, Steam Deck, and console environments'
          : 'Steam PC (controller & keyboard)',
    },
    {
      label: 'Developer & publisher',
      value: project.attribution ?? project.projectType,
    },
  ];

  return (
    <>
      <PageLead title={project.title} backHref="/selected-work/" backLabel="Back to selected work">
        <p>{copy.proof}</p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <MetadataStrip items={metadata} />

          <figure className={styles.banner} style={{ marginTop: '2rem' }}>
            <img
              src={project.heroImage}
              alt={`${project.title} official Steam store header`}
              width={920}
              height={430}
              fetchPriority="high"
            />
            <figcaption>
              <span>Official Steam store header artwork.</span>
              {project.officialWebsite && (
                <a
                  href={project.officialWebsite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action focus-ring"
                  aria-label={project.officialWebsite.ariaLabel}
                >
                  <span>Official website</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </figcaption>
          </figure>

          {project.publicMetrics && project.publicMetrics.length > 0 && (
            <div className={styles.metricsRow} aria-label="Public release metrics">
              {project.publicMetrics.map((metric) => (
                <div key={metric.label} className={styles.metricItem}>
                  <p className={styles.metricValue}>{metric.value}</p>
                  <p className={styles.metricLabel}>{metric.label}</p>
                  <a
                    href={metric.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`focus-ring ${styles.metricSource}`}
                  >
                    Source: {metric.sourceName}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {isFlagship ? (
        <section className="page-section-alt" aria-labelledby="updates-showcase-heading">
          <div className="shell">
            <h2 id="updates-showcase-heading" className="section-heading">
              The Kuldra Saga, 1.0 launch, and beyond.
            </h2>
            <p className="prose-stack" style={{ marginTop: '0.85rem' }}>
              Joined in July 2025 and supported every major content update through the September 2026 1.0 release, Luminance (1.1), and ongoing 2027 content.
            </p>
            <UpdateShowcaseCarousel slides={dragonUpdateSlides} />
          </div>
        </section>
      ) : (
        gameplayStills[project.slug] && (
          <section className="page-section-alt" aria-labelledby="gameplay-still-heading">
            <div className="shell">
              <h2 id="gameplay-still-heading" className="section-heading">
                In-game focus
              </h2>
              <figure className={styles.banner} style={{ marginTop: '1.5rem' }}>
                <img
                  src={gameplayStills[project.slug]}
                  alt={`${project.title} gameplay frame`}
                  width={1280}
                  height={720}
                  loading="lazy"
                  style={{ aspectRatio: '16 / 9' }}
                />
                <figcaption>
                  <span>{project.gameDescription}</span>
                </figcaption>
              </figure>
            </div>
          </section>
        )
      )}

      <section className="page-section" aria-labelledby="role-glance-heading">
        <div className="shell">
          <h2 id="role-glance-heading" className="section-heading">
            My role at a glance
          </h2>

          <div className={styles.gridThree} style={{ marginTop: '1.75rem' }}>
            {pillars.map((pillar) => (
              <article key={pillar.title} className="surface-panel">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>

          <p className="hairline-callout" style={{ marginTop: '2rem' }}>
            <strong>Attribution &amp; scope:</strong>{' '}
            {isFlagship
              ? 'QA delivered via DAQA supporting Jagex Ltd as part of the wider development and QA team.'
              : 'QA delivered via DAQA as part of the wider QA effort.'}{' '}
            Platform mentions reflect QA testing coverage, and all examples stay within confidentiality boundaries.
          </p>
        </div>
      </section>

      <section className="page-section-alt" aria-labelledby="trailer-heading">
        <div className="shell">
          {project.trailer && (
            <div style={{ maxWidth: '56rem' }}>
              <h2 id="trailer-heading" className="section-heading">
                Official trailer
              </h2>
              <YouTubeEmbed
                youtubeId={project.trailer.youtubeId}
                title={project.trailer.title}
                thumbnailSrc={project.trailer.thumbnailSrc}
                caption={project.trailer.title}
              />
            </div>
          )}

          <div style={{ marginTop: '3rem', paddingTop: '2.25rem', borderTop: '1px solid var(--border)' }}>
            <h2 className="section-heading">Want to see my QA workflow in detail?</h2>
            <p className="prose-stack" style={{ marginTop: '0.75rem' }}>
              Explore a worked bug report, single-variable isolation matrix, and regression checklist in QA Evidence.
            </p>
            <a href="/qa-evidence/" className="text-action focus-ring" style={{ marginTop: '0.65rem' }}>
              <span>Open QA evidence</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
