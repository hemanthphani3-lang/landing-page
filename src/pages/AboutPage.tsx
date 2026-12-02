import { CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandingImage } from '@/components/common/BrandingImage';
import { CivicReveal } from '@/components/common/MotionPrimitives';
import { PageMeta } from '@/components/common/PageMeta';

interface RoleCardData {
  title: string;
  description: string;
}

export default function AboutPage() {
  const { t } = useTranslation();
  const bodyParagraphs = t('about.bodyParagraphs', { returnObjects: true }) as string[];
  const cspPoints = t('about.cspBox.points', { returnObjects: true }) as string[];
  const roles = t('about.roles', { returnObjects: true }) as RoleCardData[];

  return (
    <>
      <PageMeta pageKey="about" />
      <section className="civic-section bg-white">
        <div className="civic-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CivicReveal>
                <p className="text-xs font-bold uppercase tracking-widest text-civic-green">
                  {t('about.eyebrow')}
                </p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
                  {t('about.heading')}
                </h1>
                <p className="mt-4 text-lg font-medium leading-relaxed text-civic-ink">
                  {t('about.lead')}
                </p>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-civic-muted sm:text-base">
                  {bodyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </CivicReveal>
            </div>

            <div className="lg:col-span-5">
              <CivicReveal delay={0.08}>
                <div className="rounded-2xl border border-civic-blue-border bg-civic-blue-soft/60 p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <BrandingImage
                      asset="kmc-clean-city-logo"
                      alt="KMC Clean City logo"
                      width={48}
                      height={48}
                      displaySizes="48px"
                      className="h-12 w-12 rounded-xl border border-civic-line bg-white object-contain p-0.5"
                    />
                    <div className="flex items-center gap-2 text-sm font-bold text-civic-navy">
                      <ShieldCheck
                        className="h-5 w-5 shrink-0 text-civic-blue"
                        aria-hidden="true"
                      />
                      <h2>{t('about.cspBox.title')}</h2>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-civic-ink">
                    {cspPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-civic-green"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CivicReveal>
            </div>
          </div>

          <CivicReveal delay={0.1}>
            <div className="mt-14 border-t border-civic-line pt-12">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-civic-navy" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold text-civic-navy">
                  {t('about.rolesHeading')}
                </h2>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map((role, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-civic-line bg-civic-surface p-5"
                  >
                    <h3 className="text-base font-bold text-civic-navy">{role.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-civic-muted">
                      {role.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </CivicReveal>
        </div>
      </section>
    </>
  );
}
