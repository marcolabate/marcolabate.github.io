import { WorkShowcase } from '@/components/home/WorkShowcase';
import { ClosingBand, PageLead } from '@/components/editorial/EditorialPrimitives';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Selected Work',
  description:
    'Embedded Game QA, player-experience investigation, and enterprise software validation across four selected engagements by Marco Labate.',
  path: '/selected-work/',
});

export default function SelectedWorkPage() {
  return (
    <>
      <PageLead title="Selected work." backHref="/" backLabel="Back to story">
        <p>
          Embedded development, full player-journey testing, and enterprise backend validation. Start with RuneScape: Dragonwilds for the deepest view of my embedded QA workflow.
        </p>
      </PageLead>
      <WorkShowcase />
      <ClosingBand />
    </>
  );
}
