import type { Metadata } from 'next';
import { PageLead } from '@/components/editorial/EditorialPrimitives';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Privacy & Cookie Notice',
  description: 'Privacy and storage information for the Marco Labate QA portfolio.',
  path: '/privacy/',
});

const privacyItems = [
  {
    title: 'Cookies and tracking',
    body: 'This site does not set first-party cookies and does not run analytics, advertising trackers, profiling scripts, or behavioral telemetry.',
  },
  {
    title: 'Theme preference',
    body: 'The site uses localStorage solely to remember your selected light or dark theme preference. This value never leaves your browser and is not used to identify visitors.',
  },
  {
    title: 'Self-hosted fonts and media',
    body: 'Typefaces and portfolio showreel assets are self-hosted directly with the static build, avoiding third-party font requests on page load.',
  },
  {
    title: 'YouTube trailers and external links',
    body: 'Official YouTube trailers load only after you explicitly click "Load official trailer", using the privacy-enhanced youtube-nocookie.com player. External links such as LinkedIn or game storefronts are contacted only when you open them.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageLead title="Privacy and cookie notice." backHref="/" backLabel="Back to story">
        <p>This portfolio is built to minimize data collection and avoid unnecessary tracking technologies.</p>
      </PageLead>

      <section className="page-section">
        <div className="shell">
          <div className="editorial-split">
            {privacyItems.map((item) => (
              <article key={item.title} className="surface-panel">
                <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.75rem' }}>
                  {item.title}
                </h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <p className="hairline-callout" style={{ marginTop: '2.5rem' }}>
            Because no non-essential cookies or tracking scripts execute before user interaction, this site does not show a cookie consent banner. This notice will be updated if third-party services are added in the future.
          </p>
        </div>
      </section>
    </>
  );
}
