import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { BrandingImage } from '@/components/common/BrandingImage';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { SITE_CONFIG } from '@/config/site';

/** Full ecosystem footer with product links, navigation, legal pages, language switcher, and dynamic copyright. */
export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="civic-section-defer border-t border-civic-navy-deep bg-civic-navy-deep text-slate-200">
      <div className="civic-container py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandingImage
                asset="kmc-clean-city-logo"
                alt="KMC Clean City logo"
                width={48}
                height={48}
                displaySizes="48px"
                loading="lazy"
                className="h-12 w-12 rounded-xl border border-white/20 bg-white object-contain p-0.5"
              />
              <div>
                <p className="text-base font-extrabold text-white">{SITE_CONFIG.brandName}</p>
                <p className="text-xs text-slate-300">{t('brand.tagline')}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300">
              {t('brand.cspDisclosure')}
            </p>
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                {t('footer.languageHeading')}
              </p>
              <LanguageSwitcher compact />
            </div>
          </div>

          {/* Product links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footer.productsHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/downloads#citizen"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {SITE_CONFIG.citizenAppName}
                </Link>
              </li>
              <li>
                <Link
                  to="/downloads#staff"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {SITE_CONFIG.staffAppName}
                </Link>
              </li>
              <li>
                <AdminPortalLink label={SITE_CONFIG.adminPortalName} variant="footer" />
              </li>
            </ul>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footer.navigationHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigationLinks
                .filter((item) => item.id !== 'home')
                .map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {t(`nav.${item.id}`)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Legal links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footer.legalHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.legalLinks.map((item) => {
                const labelMap = {
                  privacy: t('privacy.heading'),
                  terms: t('terms.heading'),
                  downloadSafety: t('downloadSafety.heading'),
                  accessibility: t('accessibility.heading'),
                } as const;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {labelMap[item.id]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-slate-300">
          <p>{t('footer.copyright', { year: currentYear })}</p>
        </div>
      </div>
    </footer>
  );
}
