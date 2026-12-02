import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CivicReveal } from '@/components/common/MotionPrimitives';
import { ECOSYSTEM_CAPABILITIES } from '@/config/features';
import type { FeatureMaturityTier } from '@/types/ecosystem';

const TIER_ORDER: readonly FeatureMaturityTier[] = [
  'implemented',
  'in_development',
  'future_possibility',
];

const TIER_STYLES: Record<
  FeatureMaturityTier,
  { badge: string; border: string; icon: typeof CheckCircle2 }
> = {
  implemented: {
    badge: 'bg-civic-green-soft text-civic-green-dark border-civic-green-border',
    border: 'border-civic-green-border',
    icon: CheckCircle2,
  },
  in_development: {
    badge: 'bg-civic-blue-soft text-civic-navy border-civic-blue-border',
    border: 'border-civic-blue-border',
    icon: Clock,
  },
  future_possibility: {
    badge: 'bg-civic-surface text-civic-muted border-civic-line',
    border: 'border-civic-line',
    icon: Sparkles,
  },
};

/** Clearly distinguishes implemented features, pilot-prep work, and future long-term insights. */
export function FutureVisionSection() {
  const { t } = useTranslation();
  const progressionSteps = t('futureVision.progressionSteps', {
    returnObjects: true,
  }) as string[];

  return (
    <section
      id="future"
      className="civic-section civic-section-defer border-t border-civic-line bg-civic-surface"
    >
      <div className="civic-container">
        <CivicReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-civic-blue">
              {t('futureVision.eyebrow')}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
              {t('futureVision.heading')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-civic-muted">
              {t('futureVision.intro')}
            </p>
          </div>
        </CivicReveal>

        {/* Conceptual progression diagram */}
        <CivicReveal delay={0.05}>
          <div className="mt-8 rounded-2xl border border-civic-blue-border bg-white p-5 shadow-sm sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-civic-blue">
              {t('futureVision.progressionTitle')}
            </p>
            <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {progressionSteps.map((label, idx) => (
                <div key={idx} className="flex flex-1 items-center gap-2.5">
                  <div className="flex min-h-[52px] w-full items-center justify-center rounded-xl border border-civic-blue-border bg-civic-blue-soft/60 px-3 py-2 text-center text-xs font-bold text-civic-navy sm:text-sm">
                    {label}
                  </div>
                  {idx < progressionSteps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-civic-blue lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </CivicReveal>

        {/* Three-tier capability transparency grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {TIER_ORDER.map((tier, tierIdx) => {
            const items = ECOSYSTEM_CAPABILITIES.filter((cap) => cap.tier === tier);
            const style = TIER_STYLES[tier];
            const TierIcon = style.icon;
            return (
              <CivicReveal key={tier} delay={tierIdx * 0.05} className="flex">
                <div
                  className={`flex w-full flex-col rounded-2xl border bg-white p-6 shadow-sm ${style.border}`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-civic-line pb-4">
                    <h3 className="text-base font-bold text-civic-navy">
                      {t(`futureVision.tiers.${tier}.title`)}
                    </h3>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                    >
                      <TierIcon className="h-3 w-3" aria-hidden="true" />
                      {t(`futureVision.tiers.${tier}.badge`)}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-4">
                    {items.map((cap) => (
                      <li key={cap.id}>
                        <p className="text-sm font-semibold text-civic-ink">
                          {t(cap.titleKey.replace(/^features\./, 'futureVision.'))}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-civic-muted">
                          {t(cap.summaryKey.replace(/^features\./, 'futureVision.'))}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </CivicReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
