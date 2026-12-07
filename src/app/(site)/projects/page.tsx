import { LegacyRedirect } from '@/components/LegacyRedirect';
import { legacyRedirectMeta } from '@/lib/site';
export const metadata=legacyRedirectMeta('/selected-work/');
export default function Projects(){return <LegacyRedirect to="/selected-work/"/>}
