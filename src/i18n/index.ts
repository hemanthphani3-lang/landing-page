import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en.json';
import te from '@/locales/te.json';
import { SITE_CONFIG } from '@/config/site';
import type { LanguageCode } from '@/types/ecosystem';

export const LANGUAGE_STORAGE_KEY = 'kmc-clean-city-lang';

// Compile-time guarantee that Telugu translations mirror every English key
const enTranslations: typeof en = en;
const teTranslations: typeof en = te;

function readStoredLanguage(): LanguageCode | null {
  if (typeof window === 'undefined') return null;
  try {
    if (typeof window.localStorage?.getItem !== 'function') return null;
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'te') {
      return saved;
    }
  } catch {
    // Storage may be unavailable in restricted contexts; fall back cleanly.
  }
  return null;
}

function detectBrowserLanguage(): LanguageCode | null {
  if (typeof navigator === 'undefined') return null;
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of candidates) {
    if (tag?.toLowerCase().startsWith('te')) {
      return 'te';
    }
    if (tag?.toLowerCase().startsWith('en')) {
      return 'en';
    }
  }
  return null;
}

export function resolveInitialLanguage(): LanguageCode {
  return readStoredLanguage() ?? detectBrowserLanguage() ?? SITE_CONFIG.defaultLanguage;
}

export function persistLanguage(language: LanguageCode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
  }
  if (typeof window !== 'undefined') {
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      }
    } catch {
      // Ignore storage quota / privacy mode errors safely.
    }
  }
}

const initialLanguage = resolveInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslations },
    te: { translation: teTranslations },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage;
}

i18n.on('languageChanged', (lng) => {
  const normalized: LanguageCode = lng === 'te' ? 'te' : 'en';
  persistLanguage(normalized);
});

export default i18n;
