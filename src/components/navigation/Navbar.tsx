import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandMark } from '@/components/common/BrandMark';
import { AdminPortalLink } from '@/components/common/AdminPortalLink';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/cn';

/** Sticky responsive navigation bar with mobile drawer and active route indicator. */
export function Navbar() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isTelugu = i18n.language === 'te';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-shadow duration-200',
        scrolled
          ? 'border-b border-civic-line bg-white/95 shadow-sm backdrop-blur-sm'
          : 'border-b border-civic-line/80 bg-white',
      )}
    >
      {/* Subtle top utility bar highlighting project status & quick Admin Portal link */}
      <div className="border-b border-civic-blue-border/70 bg-civic-blue-soft">
        <div className="civic-container flex items-center justify-between gap-2 py-1.5 text-[11px] sm:text-xs">
          <span className="min-w-0 truncate font-medium text-civic-navy">
            {t('brand.cspBadge')}
          </span>
          <div className="shrink-0">
            <AdminPortalLink
              label={t('nav.adminPortal')}
              variant="text"
              className="min-h-0 whitespace-nowrap py-0.5 text-[11px] sm:text-xs"
            />
          </div>
        </div>
      </div>

      <div className="civic-container flex h-16 items-center justify-between gap-2 sm:gap-3">
        <Link
          to="/"
          className="min-w-0 shrink rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-civic-blue"
        >
          <BrandMark size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t('nav.ariaLabel')} className="hidden items-center gap-0.5 lg:flex">
          {SITE_CONFIG.navigationLinks.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-lg font-semibold transition-colors',
                  isTelugu
                    ? 'px-1.5 py-2 text-[11px] xl:px-2.5 xl:text-[13px]'
                    : 'px-2 py-2 text-[13px] xl:px-3 xl:text-sm',
                  isActive
                    ? 'bg-civic-blue-soft text-civic-navy'
                    : 'text-civic-ink hover:bg-civic-surface hover:text-civic-navy',
                )
              }
            >
              {t(`nav.${item.id}`)}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LanguageSwitcher compact={isTelugu} />
          <Link
            to="/downloads#citizen"
            className={cn(
              'inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-civic-green px-3 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-civic-green-dark xl:px-3.5',
              isTelugu ? 'text-[11px] xl:text-xs' : 'text-xs xl:text-sm',
            )}
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t('nav.downloadCitizen')}</span>
          </Link>
        </div>

        {/* Mobile / Tablet controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-civic-line bg-white text-civic-navy transition-colors hover:bg-civic-surface"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-[97px] z-30 bg-slate-900/35"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation-drawer"
            aria-label={t('nav.ariaLabel')}
            className="relative z-40 border-t border-civic-line bg-white px-4 pb-6 pt-3 shadow-lg"
          >
            <ul className="space-y-1">
              {SITE_CONFIG.navigationLinks.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors',
                        isActive
                          ? 'border-l-4 border-l-civic-navy bg-civic-blue-soft text-civic-navy'
                          : 'text-civic-ink hover:bg-civic-surface',
                      )
                    }
                  >
                    {t(`nav.${item.id}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2.5 border-t border-civic-line pt-4">
              <Link
                to="/downloads#citizen"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-civic-green px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-civic-green-dark"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('nav.downloadCitizen')}</span>
              </Link>
              <AdminPortalLink variant="outline" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
