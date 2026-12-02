import { Camera, CheckCheck, ClipboardCheck, ShieldCheck, Truck, UserCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CivicReveal } from '@/components/common/MotionPrimitives';

const STEP_ICONS = [Camera, ClipboardCheck, UserCheck, Truck, CheckCheck] as const;

interface WorkflowStepData {
  step: string;
  actor: string;
  title: string;
  description: string;
}

/** Displays the 5-step human-authorized workflow from Citizen reporting to verified resolution. */
export function WorkflowSection({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const { t } = useTranslation();
  const steps = t('workflow.steps', { returnObjects: true }) as WorkflowStepData[];
  const HeadingTag = asPageHeading ? 'h1' : 'h2';

  return (
    <section
      id="how-it-works"
      className={`civic-section border-y border-civic-line bg-civic-surface ${asPageHeading ? '' : 'civic-section-defer'}`}
    >
      <div className="civic-container">
        <CivicReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-civic-blue">
              {t('workflow.eyebrow')}
            </p>
            <HeadingTag className="mt-2 text-2xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
              {t('workflow.heading')}
            </HeadingTag>
            <p className="mt-3 text-base leading-relaxed text-civic-muted">{t('workflow.intro')}</p>
          </div>

          <div className="mt-6 inline-flex max-w-full items-center rounded-xl border border-civic-blue-border bg-white px-4 py-2.5 text-xs font-bold text-civic-navy shadow-sm sm:text-sm">
            {t('workflow.flowSequenceLabel')}
          </div>
        </CivicReveal>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? ClipboardCheck;
            return (
              <li key={idx} className="flex">
                <CivicReveal delay={idx * 0.04} className="flex w-full">
                  <div className="flex w-full flex-col rounded-2xl border border-civic-line bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-civic-blue-soft px-2.5 py-1 text-xs font-bold text-civic-navy">
                        {item.step}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-civic-green-soft text-civic-green-dark">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-civic-blue">
                      {item.actor}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-civic-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-civic-muted">
                      {item.description}
                    </p>
                  </div>
                </CivicReveal>
              </li>
            );
          })}
        </ol>

        <CivicReveal delay={0.12}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-civic-blue-border bg-white p-4 text-sm leading-relaxed text-civic-ink">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-civic-green" aria-hidden="true" />
            <p>{t('workflow.accuracyNote')}</p>
          </div>
        </CivicReveal>
      </div>
    </section>
  );
}
