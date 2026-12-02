import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CivicReveal } from '@/components/common/MotionPrimitives';

interface BenefitItem {
  code: string;
  title: string;
  summary: string;
  potential: string;
}

/** Presents the 7 intended civic, operational, and environmental benefits for Kakinada transparently. */
export function CityImpactSection({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const { t } = useTranslation();
  const benefits = t('impact.benefits', { returnObjects: true }) as BenefitItem[];
  const HeadingTag = asPageHeading ? 'h1' : 'h2';

  return (
    <section
      id="city-impact"
      className={`civic-section bg-white ${asPageHeading ? '' : 'civic-section-defer'}`}
    >
      <div className="civic-container">
        <CivicReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-civic-green">
              {t('impact.eyebrow')}
            </p>
            <HeadingTag className="mt-2 text-2xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
              {t('impact.heading')}
            </HeadingTag>
            <p className="mt-3 text-base leading-relaxed text-civic-muted">{t('impact.intro')}</p>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-civic-blue-border bg-civic-blue-soft p-4 text-sm text-civic-navy">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
            <p className="font-medium leading-relaxed">{t('impact.disclaimer')}</p>
          </div>
        </CivicReveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, idx) => {
            const isFinalWide = idx === benefits.length - 1;
            return (
              <CivicReveal
                key={item.code}
                delay={idx * 0.03}
                className={isFinalWide ? 'flex md:col-span-2 lg:col-span-3' : 'flex'}
              >
                <article
                  className={
                    isFinalWide
                      ? 'grid w-full items-center gap-4 rounded-2xl border border-civic-line bg-white p-6 shadow-sm transition-shadow hover:shadow-civic lg:grid-cols-12'
                      : 'flex w-full flex-col rounded-2xl border border-civic-line bg-white p-6 shadow-sm transition-shadow hover:shadow-civic'
                  }
                >
                  <div className={isFinalWide ? 'lg:col-span-7' : undefined}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-civic-navy text-xs font-bold text-white">
                        {item.code}
                      </span>
                      <h3 className="text-base font-bold text-civic-navy">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-civic-muted">{item.summary}</p>
                  </div>
                  <p
                    className={
                      isFinalWide
                        ? 'rounded-lg bg-civic-green-soft p-4 text-xs font-medium leading-relaxed text-civic-ink lg:col-span-5'
                        : 'mt-4 rounded-lg bg-civic-green-soft p-3 text-xs font-medium leading-relaxed text-civic-ink'
                    }
                  >
                    {item.potential}
                  </p>
                </article>
              </CivicReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
