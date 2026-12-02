import { ArrowRight, Download, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { BrandingImage } from '@/components/common/BrandingImage';

/** Primary hero introducing KMC Clean City with immediate mobile CTA visibility and coastal Kakinada visual. */
export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden border-b border-civic-line bg-gradient-to-b from-civic-blue-soft/80 via-white to-white py-10 sm:py-16 lg:py-20">
      <div className="civic-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary message and CTAs — rendered immediately at full opacity for instant LCP */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-civic-green-border bg-civic-green-soft px-3.5 py-1.5 text-xs font-semibold text-civic-green-dark">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t('hero.eyebrow')}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-civic-navy sm:text-5xl lg:text-[3.25rem]">
              {t('hero.headline')}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-civic-muted sm:text-lg">
              {t('hero.supporting')}
            </p>

            {/* Immediate visible primary, secondary, and tertiary actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/downloads#citizen"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-civic-green px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-civic-green-dark"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('hero.primaryCta')}</span>
              </Link>

              <Link
                to="/ecosystem"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-civic-navy bg-white px-6 py-3 text-sm font-semibold text-civic-navy transition-colors hover:bg-civic-blue-soft"
              >
                <span>{t('hero.secondaryCta')}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <AdminPortalLink
                label={t('hero.tertiaryCta')}
                variant="text"
                className="px-2 sm:ml-1"
              />
            </div>

            <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-civic-line bg-civic-surface p-3.5 text-xs leading-relaxed text-civic-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-civic-navy" aria-hidden="true" />
              <p>{t('brand.cspDisclosure')}</p>
            </div>
          </div>

          {/* Kakinada-inspired coastal ecosystem visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-civic-blue-border bg-white p-5 shadow-civic sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-civic-line pb-3.5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-civic-blue">
                    {t('hero.visualTitle')}
                  </p>
                  <p className="mt-0.5 text-xs text-civic-muted">{t('hero.visualCaption')}</p>
                </div>
                <BrandingImage
                  asset="kmc-clean-city-icon"
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  displaySizes="36px"
                  className="h-9 w-9 rounded-lg border border-civic-line object-contain"
                />
              </div>

              {/* Coastal Kakinada SVG landscape */}
              <div className="mt-4 overflow-hidden rounded-xl border border-civic-blue-border/70 bg-civic-blue-soft">
                <svg
                  viewBox="0 0 480 170"
                  className="h-auto w-full"
                  role="img"
                  aria-label={t('hero.visualTitle')}
                >
                  <rect width="480" height="170" fill="#EDF5FC" />
                  <circle cx="385" cy="46" r="22" fill="#FDE68A" />
                  <path d="M0 118 Q120 105 240 116 T480 112 L480 170 L0 170 Z" fill="#CDE4F7" />
                  <line x1="255" y1="68" x2="255" y2="122" stroke="#1769AA" strokeWidth="3.5" />
                  <line x1="340" y1="74" x2="340" y2="122" stroke="#1769AA" strokeWidth="3.5" />
                  <path
                    d="M205 118 L255 72 L305 118 M255 72 L278 118 M255 72 L232 118 M305 118 L340 78 L395 118 M340 78 L362 118 M340 78 L320 118"
                    stroke="#1769AA"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.7"
                  />
                  <line x1="190" y1="118" x2="410" y2="118" stroke="#123B69" strokeWidth="3" />
                  <path d="M0 132 Q110 114 210 134 T480 128 L480 170 L0 170 Z" fill="#DDF2E1" />
                  <path
                    d="M0 148 Q160 136 310 150 T480 144 L480 170 L0 170 Z"
                    fill="#137A3F"
                    opacity="0.9"
                  />
                  <circle cx="62" cy="110" r="20" fill="#137A3F" />
                  <circle cx="84" cy="116" r="15" fill="#1F9D55" />
                  <rect x="68" y="122" width="5" height="22" fill="#123B69" />
                  <rect
                    x="115"
                    y="102"
                    width="24"
                    height="34"
                    rx="3"
                    fill="#FFFFFF"
                    stroke="#123B69"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="145"
                    y="94"
                    width="26"
                    height="42"
                    rx="3"
                    fill="#FFFFFF"
                    stroke="#1769AA"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M84 62 Q235 18 396 62"
                    fill="none"
                    stroke="#1769AA"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <circle cx="84" cy="62" r="5" fill="#137A3F" />
                  <circle cx="240" cy="40" r="6" fill="#123B69" />
                  <circle cx="396" cy="62" r="5" fill="#1769AA" />
                </svg>
              </div>

              {/* Connected 3-App Network Nodes */}
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
                <div className="min-w-0 rounded-xl border border-civic-green-border bg-civic-green-soft/70 p-2 text-center sm:p-2.5">
                  <BrandingImage
                    asset="klean-kakinada-icon"
                    alt={t('hero.nodes.citizen')}
                    width={44}
                    height={44}
                    displaySizes="44px"
                    className="mx-auto h-10 w-10 rounded-lg border border-civic-line bg-white object-cover sm:h-11 sm:w-11"
                  />
                  <p className="mt-2 break-words text-[11px] font-bold leading-tight text-civic-navy sm:text-xs">
                    {t('hero.nodes.citizen')}
                  </p>
                  <p className="mt-0.5 break-words text-[10px] leading-tight text-civic-muted sm:text-[11px]">
                    {t('hero.nodes.citizenRole')}
                  </p>
                </div>

                <div className="min-w-0 rounded-xl border border-civic-blue-border bg-civic-blue-soft/80 p-2 text-center sm:p-2.5">
                  <BrandingImage
                    asset="kmc-admin-icon"
                    alt={t('hero.nodes.admin')}
                    width={44}
                    height={44}
                    displaySizes="44px"
                    className="mx-auto h-10 w-10 rounded-lg border border-civic-line bg-white object-contain sm:h-11 sm:w-11"
                  />
                  <p className="mt-2 break-words text-[11px] font-bold leading-tight text-civic-navy sm:text-xs">
                    {t('hero.nodes.admin')}
                  </p>
                  <p className="mt-0.5 break-words text-[10px] leading-tight text-civic-muted sm:text-[11px]">
                    {t('hero.nodes.adminRole')}
                  </p>
                </div>

                <div className="min-w-0 rounded-xl border border-civic-line bg-civic-surface p-2 text-center sm:p-2.5">
                  <BrandingImage
                    asset="kmc-staff-icon"
                    alt={t('hero.nodes.staff')}
                    width={44}
                    height={44}
                    displaySizes="44px"
                    className="mx-auto h-10 w-10 rounded-lg border border-civic-line bg-white object-cover sm:h-11 sm:w-11"
                  />
                  <p className="mt-2 break-words text-[11px] font-bold leading-tight text-civic-navy sm:text-xs">
                    {t('hero.nodes.staff')}
                  </p>
                  <p className="mt-0.5 break-words text-[10px] leading-tight text-civic-muted sm:text-[11px]">
                    {t('hero.nodes.staffRole')}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-center text-[11px] font-medium text-civic-muted">
                {t('common.conceptualLabel')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
