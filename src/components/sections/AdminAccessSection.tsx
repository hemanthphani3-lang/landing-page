import { Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { BrandingImage } from '@/components/common/BrandingImage';
import { CivicReveal } from '@/components/common/MotionPrimitives';

/** Dedicated KMC Admin Portal gateway section enforcing safe validated HTTPS redirection. */
export function AdminAccessSection() {
  const { t } = useTranslation();
  const securityRules = t('adminAccess.securityRules', { returnObjects: true }) as string[];

  return (
    <section className="civic-section civic-section-defer bg-white">
      <div className="civic-container">
        <CivicReveal>
          <div className="rounded-2xl border border-civic-blue-border bg-civic-blue-soft/60 p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <BrandingImage
                    asset="kmc-admin-icon"
                    alt="KMC Admin Portal logo"
                    width={52}
                    height={52}
                    displaySizes="52px"
                    loading="lazy"
                    className="h-12 w-12 rounded-xl border border-civic-line bg-white object-contain p-0.5 shadow-sm"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-civic-blue">
                      {t('adminAccess.eyebrow')}
                    </p>
                    <h2 className="text-2xl font-extrabold text-civic-navy sm:text-3xl">
                      {t('adminAccess.heading')}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm font-semibold text-civic-navy">
                  {t('adminAccess.subheading')}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-civic-muted sm:text-base">
                  {t('adminAccess.description')}
                </p>

                <div className="mt-6">
                  <AdminPortalLink variant="button" showUnavailableBanner />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-civic-blue-border bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-civic-navy">
                    <Lock className="h-4 w-4 text-civic-blue" aria-hidden="true" />
                    <span>{t('adminAccess.subheading')}</span>
                  </div>
                  <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-civic-muted sm:text-sm">
                    {securityRules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-civic-green"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CivicReveal>
      </div>
    </section>
  );
}
