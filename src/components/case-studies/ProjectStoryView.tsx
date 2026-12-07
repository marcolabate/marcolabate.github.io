import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/project';
import {
  dragonContributionAreas,
  dragonMilestones,
  dragonStories,
  secondaryStories,
  workCopy,
  type QAStory,
} from '@/data/portfolioV3';
import {
  ClosingBand,
  EditorialTable,
  MetadataStrip,
  PageLead,
  StepSequence,
} from '@/components/editorial/EditorialPrimitives';
import { YouTubeEmbed } from '@/components/ui/YouTubeEmbed';
import styles from './caseStudies.module.css';

function StoryChapter({ story, index }: { story: QAStory; index: number }) {
  return (
    <article id={story.id} className={styles.storySection}>
      <div className={styles.storyHeader}>
        <h2 className="section-heading">
          <span className="tabular" style={{ color: 'var(--accent)', marginRight: '0.6rem' }}>
            {index + 1}.
          </span>
          {story.title}
        </h2>
        <p className={styles.storyStatus}>{story.status}</p>
      </div>

      <div className="editorial-split">
        <div className={`surface-panel ${styles.outcomePanel}`}>
          <h3>Outcome</h3>
          <p>{story.outcome}</p>
        </div>
        <div className="surface-panel">
          <h3>Quality risk</h3>
          <p>{story.risk}</p>
        </div>
      </div>

      <div className={styles.storyBlock}>
        <h3 className={styles.subHeading}>Initial signal</h3>
        <p className="prose-stack">{story.signal}</p>
      </div>

      <div className={styles.storyBlock}>
        <h3 className={styles.subHeading}>Investigation flow</h3>
        <StepSequence steps={story.steps} />
      </div>

      <div className={styles.storyBlock}>
        <h3 className={styles.subHeading}>Evidence structure</h3>
        <EditorialTable caption={story.evidenceTitle} headers={story.headers} rows={story.rows} />
      </div>

      <div className={styles.storyBlock}>
        <h3 className={styles.subHeading}>Verification and resolution</h3>
        <p className="prose-stack">{story.verification}</p>
      </div>
    </article>
  );
}

export function ProjectStoryView({ project }: { project: Project }) {
  const isFlagship = project.slug === 'runescape-dragonwilds';
  const stories = isFlagship ? dragonStories : [secondaryStories[project.slug]];
  const copy = workCopy[project.slug];

  const metadata = [
    { label: 'Role and partner', value: copy.role },
    { label: 'Developer and publisher', value: project.attribution ?? project.projectType },
    {
      label: 'QA coverage',
      value: isFlagship
        ? 'Steam, Epic Games Store, Windows Store / WinGDK, Jagex Launcher, and consoles'
        : project.slug === 'possessors'
          ? 'PC, Steam Deck, and console environments'
          : 'Steam PC, controller and keyboard input',
    },
    {
      label: 'Primary focus',
      value: isFlagship
        ? 'WinGDK release ownership, 1.0 live updates, dedicated servers, and 1.1 RC prep'
        : project.slug === 'possessors'
          ? 'Full progression, combat, traversal, readability'
          : 'Onboarding, controller usability, GUESS-18',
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

          {project.gameDescription && (
            <p className="prose-stack" style={{ marginTop: '2rem' }}>
              {project.gameDescription}
            </p>
          )}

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

      <section className="page-section-alt" aria-labelledby="contributions-heading">
        <div className="shell editorial-split">
          <div>
            <h2 id="contributions-heading" className="section-heading">
              My QA contribution.
            </h2>
            {project.qaValueShown && (
              <p className="prose-stack" style={{ marginTop: '1.25rem' }}>
                {project.qaValueShown}
              </p>
            )}
            {isFlagship && (
              <p className="prose-stack" style={{ marginTop: '1rem' }}>
                This work demonstrates embedded QA ownership beyond logging individual bugs: combining platform-specific release knowledge, systematic content coverage, player-impact assessment, and technical investigation inside an active live game development environment.
              </p>
            )}
          </div>
          <div>
            <h3 className={styles.subHeading}>Key responsibilities</h3>
            <ul className="editorial-list">
              {project.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {isFlagship && (
          <div className="shell" style={{ marginTop: '2.75rem' }}>
            <h3 className={styles.subHeading}>Key contribution areas</h3>
            <div className={styles.gridThree} style={{ marginTop: '1rem' }}>
              {dragonContributionAreas.map((item) => (
                <div key={item.area} className="surface-panel">
                  <p className={styles.accentLabel}>{item.area}</p>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="shell" style={{ marginTop: '2.5rem' }}>
          <p className="hairline-callout">
            <strong>Scope and confidentiality:</strong>{' '}
            {isFlagship
              ? 'QA was delivered via DAQA as part of the wider QA effort supporting Jagex.'
              : 'QA was delivered via DAQA as part of the wider QA effort.'}{' '}
            Platform references describe testing exposure, not release availability. Internal identifiers, build numbers, bug counts, and unreleased details are intentionally omitted.
          </p>
        </div>
      </section>

      {isFlagship && (
        <section className="page-section" aria-labelledby="milestones-heading">
          <div className="shell">
            <h2 id="milestones-heading" className="section-heading">
              Release and feature coverage (September–December 2026)
            </h2>
            <p className="prose-stack" style={{ marginTop: '1rem' }}>
              Selected milestones from the 1.0 launch cycle through live updates (1.0.1, 1.0.2, hotfixes) and pre-release preparation for Luminance (1.1).
            </p>

            <ol className={styles.milestoneList}>
              {dragonMilestones.map((milestone) => (
                <li key={milestone.title} className={styles.milestoneItem}>
                  <div>
                    <p className={styles.milestonePeriod}>{milestone.period}</p>
                    <p className={styles.milestonePhase}>{milestone.phase}</p>
                  </div>
                  <div>
                    <h3 className={styles.subHeading}>{milestone.title}</h3>
                    <p className="prose-stack">{milestone.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="hairline-callout" style={{ marginTop: '2rem' }}>
              <strong>December pre-release status:</strong> Luminance (1.1) was publicly scheduled for 8 December 2026. Its testing above is presented strictly as pre-release QA preparation; no launch outcome or final release sign-off is claimed as of 7 December 2026.
            </p>
          </div>
        </section>
      )}

      <section className={isFlagship ? 'page-section-alt' : 'page-section'}>
        <div className="shell">
          <h2 className="section-heading">
            {isFlagship ? 'Technical QA highlights' : 'Methodology walkthrough'}
          </h2>
          <nav className={styles.jumpNav} style={{ marginTop: '1rem' }} aria-label="Case study sections">
            {stories.map((story, index) => (
              <a key={story.id} href={`#${story.id}`} className="focus-ring">
                <span className={styles.jumpIndex}>{index + 1}.</span>
                <span>{story.title}</span>
              </a>
            ))}
          </nav>

          {stories.map((story, index) => (
            <StoryChapter key={story.id} story={story} index={index} />
          ))}

          {project.trailer && (
            <div style={{ marginTop: '3rem', maxWidth: '52rem' }}>
              <h2 className="section-heading">Official trailer reference</h2>
              <YouTubeEmbed
                youtubeId={project.trailer.youtubeId}
                title={project.trailer.title}
                thumbnailSrc={project.trailer.thumbnailSrc}
                caption={project.trailer.title}
              />
            </div>
          )}

          <div style={{ marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border)' }}>
            <h2 className="section-heading">See the investigation method in full detail.</h2>
            <p className="prose-stack" style={{ marginTop: '0.85rem' }}>
              Explore a complete fictional bug report, feature test matrix, single-variable isolation log, and regression checklist.
            </p>
            <a href="/qa-evidence/" className="text-action focus-ring" style={{ marginTop: '0.75rem' }}>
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
