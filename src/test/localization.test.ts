import { describe, expect, it } from 'vitest';
import en from '@/locales/en.json';
import te from '@/locales/te.json';
import i18n, { LANGUAGE_STORAGE_KEY } from '@/i18n';

function collectKeysAndCheckNonEmpty(obj: unknown, prefix = ''): string[] {
  if (typeof obj === 'string') {
    expect(obj.trim().length, `Empty translation string at ${prefix}`).toBeGreaterThan(0);
    return [prefix];
  }
  if (Array.isArray(obj)) {
    expect(obj.length, `Empty array at ${prefix}`).toBeGreaterThan(0);
    return obj.flatMap((item, idx) => collectKeysAndCheckNonEmpty(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectKeysAndCheckNonEmpty(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

describe('English and Telugu localization parity', () => {
  it('has identical key structures and zero empty translations in en.json and te.json', () => {
    const enKeys = collectKeysAndCheckNonEmpty(en);
    const teKeys = collectKeysAndCheckNonEmpty(te);
    expect(teKeys).toEqual(enKeys);
  });

  it('switches language and persists preference to localStorage and html[lang]', async () => {
    await i18n.changeLanguage('te');
    expect(document.documentElement.lang).toBe('te');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('te');

    await i18n.changeLanguage('en');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
  });
});
