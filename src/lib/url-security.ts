import type { SafeUrlValidationResult } from '@/types/ecosystem';

const DISALLOWED_SCHEMES = ['javascript:', 'data:', 'vbscript:', 'file:'];

function isLoopbackHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

/**
 * Validates external HTTPS URLs from static configuration or environment variables.
 * Never accepts arbitrary query-string redirect targets.
 */
export function validateExternalHttpsUrl(
  rawValue: string | undefined | null,
  options: { allowLocalhostInDev?: boolean } = {},
): SafeUrlValidationResult {
  const trimmed = rawValue?.trim() ?? '';
  if (!trimmed) {
    return { isValid: false, sanitizedUrl: null, reason: 'empty' };
  }

  const lower = trimmed.toLowerCase();
  if (DISALLOWED_SCHEMES.some((scheme) => lower.startsWith(scheme))) {
    return { isValid: false, sanitizedUrl: null, reason: 'disallowed_scheme' };
  }

  try {
    const parsed = new URL(trimmed);
    const allowLocalHttp = Boolean(options.allowLocalhostInDev) && isLoopbackHost(parsed.hostname);

    if (parsed.protocol === 'https:') {
      return { isValid: true, sanitizedUrl: parsed.toString(), reason: null };
    }
    if (parsed.protocol === 'http:' && allowLocalHttp) {
      return { isValid: true, sanitizedUrl: parsed.toString(), reason: null };
    }
    if (parsed.protocol === 'http:') {
      return { isValid: false, sanitizedUrl: null, reason: 'insecure_protocol' };
    }
    return { isValid: false, sanitizedUrl: null, reason: 'disallowed_scheme' };
  } catch {
    return { isValid: false, sanitizedUrl: null, reason: 'invalid_format' };
  }
}

/**
 * Validates an APK distribution URL. Allows strict HTTPS external release URLs
 * or controlled root-relative `/downloads/*.apk` paths without path traversal.
 */
export function validateApkDownloadUrl(
  rawValue: string | undefined | null,
  options: { allowLocalhostInDev?: boolean } = {},
): SafeUrlValidationResult {
  const trimmed = rawValue?.trim() ?? '';
  if (!trimmed) {
    return { isValid: false, sanitizedUrl: null, reason: 'empty' };
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    if (trimmed.includes('..') || !trimmed.toLowerCase().endsWith('.apk')) {
      return { isValid: false, sanitizedUrl: null, reason: 'invalid_format' };
    }
    return { isValid: true, sanitizedUrl: trimmed, reason: null };
  }

  return validateExternalHttpsUrl(trimmed, options);
}

const SIMPLE_EMAIL_REGEX = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;

/** Validates a public support email address before rendering mailto links. */
export function validateSupportEmail(rawValue: string | undefined | null): string | null {
  const trimmed = rawValue?.trim() ?? '';
  if (!trimmed || !SIMPLE_EMAIL_REGEX.test(trimmed)) {
    return null;
  }
  return trimmed;
}
