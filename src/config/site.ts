import { validateExternalHttpsUrl, validateSupportEmail } from '@/lib/url-security';
import type { LanguageCode, LegalLinkConfig, NavLinkConfig } from '@/types/ecosystem';

const isDev = import.meta.env.DEV;

const siteUrlCheck = validateExternalHttpsUrl(import.meta.env.VITE_SITE_URL, {
  allowLocalhostInDev: isDev,
});

const adminUrlCheck = validateExternalHttpsUrl(import.meta.env.VITE_ADMIN_PORTAL_URL, {
  allowLocalhostInDev: isDev,
});

const rawDefaultLang = import.meta.env.VITE_DEFAULT_LANGUAGE?.trim().toLowerCase();
const defaultLanguage: LanguageCode = rawDefaultLang === 'te' ? 'te' : 'en';

export const SITE_CONFIG = {
  brandName: 'KMC Clean City',
  citizenAppName: 'Klean Kakinada',
  staffAppName: 'KMC Sanitation Staff',
  adminPortalName: 'KMC Admin Portal',
  siteUrl: siteUrlCheck.sanitizedUrl,
  adminPortal: {
    url: adminUrlCheck.sanitizedUrl,
    isAvailable: adminUrlCheck.isValid,
    errorReason: adminUrlCheck.reason,
  },
  supportEmail: validateSupportEmail(import.meta.env.VITE_SUPPORT_EMAIL),
  defaultLanguage,
  sourceRepositoryUrl: 'https://github.com/hemanthphani3-lang/KMC-admin-CSP',
  brandingAssets: {
    ecosystemLogo: '/assets/branding/kmc-clean-city-logo.png',
    ecosystemIcon: '/assets/branding/kmc-clean-city-icon.png',
    citizenIcon: '/assets/branding/klean-kakinada-icon.jpg',
    citizenLauncherIcon: '/assets/branding/klean-kakinada-launcher.png',
    staffIcon: '/assets/branding/kmc-staff-icon.jpg',
    staffLauncherIcon: '/assets/branding/kmc-staff-launcher.png',
    adminIcon: '/assets/branding/kmc-admin-icon.png',
  },
  navigationLinks: [
    { id: 'home', path: '/' },
    { id: 'ecosystem', path: '/ecosystem' },
    { id: 'howItWorks', path: '/how-it-works' },
    { id: 'cityImpact', path: '/city-impact' },
    { id: 'downloads', path: '/downloads' },
    { id: 'about', path: '/about' },
    { id: 'contact', path: '/contact' },
  ] satisfies readonly NavLinkConfig[],
  legalLinks: [
    { id: 'privacy', path: '/privacy' },
    { id: 'terms', path: '/terms' },
    { id: 'downloadSafety', path: '/download-safety' },
    { id: 'accessibility', path: '/accessibility' },
  ] satisfies readonly LegalLinkConfig[],
} as const;
