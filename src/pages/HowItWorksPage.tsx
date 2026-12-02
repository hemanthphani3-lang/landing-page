import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { PageMeta } from '@/components/common/PageMeta';
import { WorkflowSection } from '@/components/sections/WorkflowSection';

export default function HowItWorksPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageMeta pageKey="howItWorks" />
      <WorkflowSection asPageHeading />
      <section className="civic-section bg-white">
        <div className="civic-container flex flex-col items-start justify-between gap-6 rounded-2xl border border-civic-blue-border bg-civic-blue-soft/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-civic-navy">{t('downloads.heading')}</h2>
            <p className="mt-1 max-w-xl text-sm text-civic-muted">{t('downloads.intro')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/downloads"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-civic-green px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-civic-green-dark"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.downloads')}</span>
            </Link>
            <AdminPortalLink variant="outline" />
          </div>
        </div>
      </section>
    </>
  );
}
