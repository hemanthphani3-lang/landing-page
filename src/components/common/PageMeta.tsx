import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '@/config/site';

interface PageMetaProps {
  pageKey:
    | 'home'
    | 'ecosystem'
    | 'howItWorks'
    | 'cityImpact'
    | 'downloads'
    | 'about'
    | 'contact'
    | 'privacy'
    | 'terms'
    | 'downloadSafety'
    | 'accessibility'
    | 'notFound';
}

function upsertMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Synchronizes page title, description, Open Graph tags, language metadata,
 * and verified canonical URLs (omitting canonical if production domain is unset).
 */
export function PageMeta({ pageKey }: PageMetaProps) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const title = t(`meta.${pageKey}.title`);
  const description = t(`meta.${pageKey}.description`);
  const lang = i18n.language === 'te' ? 'te' : 'en';

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:locale', lang === 'te' ? 'te_IN' : 'en_IN');

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (SITE_CONFIG.siteUrl) {
      const canonicalHref = new URL(pathname, SITE_CONFIG.siteUrl).toString();
      if (existingCanonical) {
        existingCanonical.href = canonicalHref;
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalHref;
        document.head.appendChild(link);
      }
      upsertMetaTag('property', 'og:url', canonicalHref);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }
  }, [description, lang, pathname, title]);

  return null;
}
