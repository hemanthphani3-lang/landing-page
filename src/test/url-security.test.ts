import { describe, expect, it } from 'vitest';
import {
  validateApkDownloadUrl,
  validateExternalHttpsUrl,
  validateSupportEmail,
} from '@/lib/url-security';

describe('url-security validators', () => {
  it('accepts valid HTTPS external portal URLs', () => {
    const res = validateExternalHttpsUrl('https://kmc-admin-csp-admin-web-ebon.vercel.app/');
    expect(res.isValid).toBe(true);
    expect(res.sanitizedUrl).toBe('https://kmc-admin-csp-admin-web-ebon.vercel.app/');
    expect(res.reason).toBeNull();
  });

  it('rejects insecure HTTP URLs for production origins', () => {
    const res = validateExternalHttpsUrl('http://example.org/admin');
    expect(res.isValid).toBe(false);
    expect(res.sanitizedUrl).toBeNull();
    expect(res.reason).toBe('insecure_protocol');
  });

  it('rejects dangerous URI schemes like javascript: and data:', () => {
    expect(validateExternalHttpsUrl('javascript:alert(1)').reason).toBe('disallowed_scheme');
    expect(validateExternalHttpsUrl('data:text/html,<script>').reason).toBe('disallowed_scheme');
    expect(validateExternalHttpsUrl('vbscript:msgbox(1)').reason).toBe('disallowed_scheme');
  });

  it('validates APK download paths safely without path traversal', () => {
    expect(validateApkDownloadUrl('/downloads/klean-kakinada-v1.0.0.apk').isValid).toBe(true);
    expect(validateApkDownloadUrl('//evil.example/app.apk').isValid).toBe(false);
    expect(validateApkDownloadUrl('/downloads/../secret.apk').isValid).toBe(false);
    expect(validateApkDownloadUrl('/downloads/not-an-apk.txt').isValid).toBe(false);
    expect(
      validateApkDownloadUrl('https://github.com/org/repo/releases/download/v1.0.0/app.apk')
        .isValid,
    ).toBe(true);
  });

  it('validates public support email format cleanly', () => {
    expect(validateSupportEmail('hemanthphani3@gmail.com')).toBe('hemanthphani3@gmail.com');
    expect(validateSupportEmail('hemanthphani3gmail.com')).toBeNull();
    expect(validateSupportEmail('')).toBeNull();
  });
});
