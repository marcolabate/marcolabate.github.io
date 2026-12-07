import { HeroStage } from './HeroStage';
import { JourneySection } from './JourneySection';
import { WorkShowcase } from './WorkShowcase';
import { MethodWorkbench } from './MethodWorkbench';
import { ClosingBand } from '@/components/editorial/EditorialPrimitives';

export function HomePage() {
  return (
    <>
      <HeroStage />
      <JourneySection />
      <WorkShowcase />
      <MethodWorkbench />
      <ClosingBand />
    </>
  );
}
