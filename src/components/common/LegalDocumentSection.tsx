import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common/PageMeta';
import { CivicReveal } from '@/components/common/MotionPrimitives';
import { SITE_CONFIG } from '@/config/site';

interface LegalSectionData {
  title: string;
  paragraphs: string[];
}

interface LegalDocumentSectionProps {
  translationPrefix: 'privacy' | 'terms' | 'downloadSafety' | 'accessibility';
}

/** Shared structured layout for Privacy Policy, Terms of Use, Download Safety, and Accessibility pages. */
export function LegalDocumentSection({ translationPrefix }: LegalDocumentSectionProps) {
  const { t } = useTranslation();
  const sections = t(`${translationPrefix}.sections`, {
    returnObjects: true,
  }) as LegalSectionData[];

  return (
    <>
      <PageMeta pageKey={translationPrefix} />
      <section className="civic-section bg-white">
        <div className="civic-container">
          <div className="mx-auto max-w-3xl">
            <CivicReveal>
              <p className="text-xs font-bold uppercase tracking-widest text-civic-blue">
                {t(`${translationPrefix}.eyebrow`)}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
                {t(`${translationPrefix}.heading`)}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-civic-muted">
                {t(`${translationPrefix}.intro`)}
              </p>
            </CivicReveal>

            <div className="mt-8 space-y-6">
              {sections.map((section, idx) => (
                <CivicReveal key={idx} delay={idx * 0.03}>
                  <article className="rounded-2xl border border-civic-line bg-civic-surface p-6">
                    <h2 className="text-lg font-bold text-civic-navy">{section.title}</h2>
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-civic-ink">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </CivicReveal>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-civic-line pt-6 text-sm">
              <Link
                to="/contact"
                className="font-semibold text-civic-blue underline-offset-4 hover:underline"
              >
                {t('nav.contact')}
              </Link>
              <div className="flex flex-wrap gap-4">
                {SITE_CONFIG.legalLinks.map((link) => (
                  <Link
                    key={link.id}
                    to={link.path}
                    className="text-civic-muted underline-offset-4 hover:text-civic-navy hover:underline"
                  >
                    {t(`${link.id}.heading`)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
