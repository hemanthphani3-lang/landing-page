import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageMeta pageKey="notFound" />
      <section className="civic-section bg-white">
        <div className="civic-container">
          <div className="mx-auto max-w-lg rounded-2xl border border-civic-line bg-civic-surface p-8 text-center shadow-sm">
            <p className="font-mono text-sm font-bold text-civic-blue">{t('notFound.code')}</p>
            <h1 className="mt-2 text-2xl font-extrabold text-civic-navy sm:text-3xl">
              {t('notFound.heading')}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-civic-muted">
              {t('notFound.description')}
            </p>
            <div className="mt-6">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-civic-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-civic-navy-deep"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('notFound.cta')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
