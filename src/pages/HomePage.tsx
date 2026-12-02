import { PageMeta } from '@/components/common/PageMeta';
import { EcosystemAppsSection } from '@/components/applications/EcosystemAppsSection';
import { AdminAccessSection } from '@/components/sections/AdminAccessSection';
import { CityImpactSection } from '@/components/sections/CityImpactSection';
import { FutureVisionSection } from '@/components/sections/FutureVisionSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkflowSection } from '@/components/sections/WorkflowSection';

/** Complete homepage uniting Hero, 3-App Ecosystem, 5-Step Workflow, City Impact, Future Vision, and Admin Access. */
export function HomePage() {
  return (
    <>
      <PageMeta pageKey="home" />
      <HeroSection />
      <EcosystemAppsSection />
      <WorkflowSection />
      <CityImpactSection />
      <FutureVisionSection />
      <AdminAccessSection />
    </>
  );
}
