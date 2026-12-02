import { PageMeta } from '@/components/common/PageMeta';
import { CityImpactSection } from '@/components/sections/CityImpactSection';
import { FutureVisionSection } from '@/components/sections/FutureVisionSection';

export default function CityImpactPage() {
  return (
    <>
      <PageMeta pageKey="cityImpact" />
      <CityImpactSection asPageHeading />
      <FutureVisionSection />
    </>
  );
}
