import { PageMeta } from '@/components/common/PageMeta';
import { EcosystemAppsSection } from '@/components/applications/EcosystemAppsSection';
import { AdminAccessSection } from '@/components/sections/AdminAccessSection';

export default function EcosystemPage() {
  return (
    <>
      <PageMeta pageKey="ecosystem" />
      <EcosystemAppsSection asPageHeading />
      <AdminAccessSection />
    </>
  );
}
