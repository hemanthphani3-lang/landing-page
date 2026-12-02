import { CheckCircle2, Download, Info, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { BrandingImage } from '@/components/common/BrandingImage';
import { CivicReveal } from '@/components/common/MotionPrimitives';

/** Displays the three separate purpose-built applications without merging them into one generic tool. */
export function EcosystemAppsSection({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const { t } = useTranslation();

  const citizenFeatures = t('ecosystem.cards.citizen.features', {
    returnObjects: true,
  }) as string[];
  const staffFeatures = t('ecosystem.cards.staff.features', {
    returnObjects: true,
  }) as string[];
  const adminFeatures = t('ecosystem.cards.admin.features', {
    returnObjects: true,
  }) as string[];

  const HeadingTag = asPageHeading ? 'h1' : 'h2';

  return (
    <section
      id="ecosystem"
      className={`civic-section bg-white ${asPageHeading ? '' : 'civic-section-defer'}`}
    >
      <div className="civic-container">
        <CivicReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-civic-green">
              {t('ecosystem.eyebrow')}
            </p>
            <HeadingTag className="mt-2 text-2xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
              {t('ecosystem.heading')}
            </HeadingTag>
            <p className="mt-3 text-base leading-relaxed text-civic-muted">
              {t('ecosystem.intro')}
            </p>
          </div>
        </CivicReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Card 1: Klean Kakinada — Citizen Application */}
          <CivicReveal delay={0.04} className="flex">
            <article className="flex w-full flex-col rounded-2xl border border-civic-green-border bg-white p-6 shadow-civic transition-shadow hover:shadow-civic-hover">
              <div className="flex items-start gap-4">
                <BrandingImage
                  asset="klean-kakinada-icon"
                  alt="Klean Kakinada citizen application icon"
                  width={64}
                  height={64}
                  displaySizes="64px"
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-civic-line bg-white object-cover shadow-sm"
                />
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-civic-green-soft px-2.5 py-0.5 text-xs font-semibold text-civic-green-dark">
                    {t('ecosystem.cards.citizen.badge')}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-civic-navy">
                    {t('ecosystem.cards.citizen.name')}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-civic-muted">
                {t('ecosystem.cards.citizen.description')}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-civic-ink">
                {citizenFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-civic-green"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-civic-green-border/70 bg-civic-green-soft p-3 text-xs leading-relaxed text-civic-ink">
                <div className="flex items-start gap-2">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-civic-green-dark"
                    aria-hidden="true"
                  />
                  <span>{t('ecosystem.cards.citizen.note')}</span>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to="/downloads#citizen"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-civic-green px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-civic-green-dark"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('ecosystem.cards.citizen.cta')}</span>
                </Link>
              </div>
            </article>
          </CivicReveal>

          {/* Card 2: KMC Sanitation Staff — Workforce Application */}
          <CivicReveal delay={0.08} className="flex">
            <article className="flex w-full flex-col rounded-2xl border border-civic-line bg-white p-6 shadow-civic transition-shadow hover:shadow-civic-hover">
              <div className="flex items-start gap-4">
                <BrandingImage
                  asset="kmc-staff-icon"
                  alt="KMC Sanitation Staff application icon"
                  width={64}
                  height={64}
                  displaySizes="64px"
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-civic-line bg-white object-cover shadow-sm"
                />
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-civic-blue-soft px-2.5 py-0.5 text-xs font-semibold text-civic-navy">
                    {t('ecosystem.cards.staff.badge')}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-civic-navy">
                    {t('ecosystem.cards.staff.name')}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-civic-muted">
                {t('ecosystem.cards.staff.description')}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-civic-ink">
                {staffFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium leading-relaxed text-amber-950">
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span>{t('ecosystem.cards.staff.notice')}</span>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to="/downloads#staff"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-civic-navy bg-white px-4 py-2.5 text-sm font-bold text-civic-navy transition-colors hover:bg-civic-blue-soft"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('ecosystem.cards.staff.cta')}</span>
                </Link>
              </div>
            </article>
          </CivicReveal>

          {/* Card 3: KMC Admin Portal — Administrative Website */}
          <CivicReveal delay={0.12} className="flex">
            <article className="flex w-full flex-col rounded-2xl border border-civic-blue-border bg-white p-6 shadow-civic transition-shadow hover:shadow-civic-hover">
              <div className="flex items-start gap-4">
                <BrandingImage
                  asset="kmc-admin-icon"
                  alt="KMC Admin Portal logo"
                  width={64}
                  height={64}
                  displaySizes="64px"
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-civic-line bg-white object-contain p-0.5 shadow-sm"
                />
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-civic-navy px-2.5 py-0.5 text-xs font-semibold text-white">
                    {t('ecosystem.cards.admin.badge')}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-civic-navy">
                    {t('ecosystem.cards.admin.name')}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-civic-muted">
                {t('ecosystem.cards.admin.description')}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-civic-ink">
                {adminFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-civic-navy"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-civic-blue-border bg-civic-blue-soft p-3 text-xs leading-relaxed text-civic-navy">
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-civic-navy"
                    aria-hidden="true"
                  />
                  <span>{t('ecosystem.cards.admin.notice')}</span>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <AdminPortalLink
                  label={t('ecosystem.cards.admin.cta')}
                  variant="button"
                  className="w-full"
                  showUnavailableBanner
                />
              </div>
            </article>
          </CivicReveal>
        </div>
      </div>
    </section>
  );
}
