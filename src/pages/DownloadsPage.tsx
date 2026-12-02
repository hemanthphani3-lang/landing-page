import { PageMeta } from '@/components/common/PageMeta';
import { DownloadCenterSection } from '@/components/downloads/DownloadCenterSection';

export default function DownloadsPage() {
  return (
    <>
      <PageMeta pageKey="downloads" />
      <DownloadCenterSection />
    </>
  );
}
