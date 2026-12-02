import { createHash } from 'node:crypto';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/ecosystem',
  '/how-it-works',
  '/city-impact',
  '/downloads',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/download-safety',
  '/accessibility',
] as const;

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
] as const;

test.describe('KMC Clean City E2E, Responsive, Security & WCAG 2.2 AA', () => {
  test('all English routes load cleanly without console errors, broken images, or WCAG 2.2 AA violations', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(String(err));
    });

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toHaveCount(1);

      const brokenImages = await page.evaluate(() => {
        return Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src);
      });
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);

      const axeEn = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(axeEn.violations, `Axe violations (EN) on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Telugu localization persists across reload and passes WCAG 2.2 AA checks', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'తెలుగు' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'te');
    await expect(page.locator('h1')).toContainText('శుభ్రమైన కాకినాడను కలిసి నిర్మిద్దాం.');

    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('lang', 'te');

    for (const route of ['/', '/ecosystem', '/downloads', '/privacy', '/contact']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const axeTe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(axeTe.violations, `Axe violations (TE) on ${route}`).toEqual([]);
    }
  });

  test('verifies responsive layout without horizontal overflow at 360px, 390px, 768px, 1024px, and 1440px in EN and TE', async ({
    page,
  }) => {
    for (const lang of ['en', 'te'] as const) {
      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto('/', { waitUntil: 'networkidle' });
        if (lang === 'te') {
          await page.getByRole('button', { name: 'తెలుగు' }).first().click();
          await expect(page.locator('html')).toHaveAttribute('lang', 'te');
        } else {
          await page.getByRole('button', { name: 'English' }).first().click();
          await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        }

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${vp.name} (${lang})`,
        ).toBeLessThanOrEqual(overflow.innerWidth);
      }
    }
  });

  test('mobile drawer keyboard behavior and security guard against query redirect tampering', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?redirect=https://malicious.example.com&next=javascript:alert(1)', {
      waitUntil: 'networkidle',
    });

    // Verify Admin Portal links remain locked to configured URL, never query param
    const adminLinks = page.locator('a[href*="vercel.app"]');
    const count = await adminLinks.count();
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        const href = await adminLinks.nth(i).getAttribute('href');
        expect(href).toBe('https://kmc-admin-csp-admin-web-ebon.vercel.app/');
        expect(await adminLinks.nth(i).getAttribute('rel')).toContain('noopener');
      }
    }

    // Verify no anchor ever points to evil domain or javascript:
    const badLinks = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a'))
        .map((a) => a.getAttribute('href') ?? '')
        .filter((href) => href.includes('malicious.example') || href.startsWith('javascript:'));
    });
    expect(badLinks).toEqual([]);

    // Open mobile drawer and close via Escape
    const menuBtn = page.getByRole('button', { name: /Open navigation menu/i });
    await menuBtn.click();
    await expect(page.locator('#mobile-navigation-drawer')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-navigation-drawer')).toBeHidden();
  });

  test('downloads page serves verifiable Citizen and Staff APK binaries matching exact byte size and SHA-256', async ({
    page,
  }) => {
    await page.goto('/downloads', { waitUntil: 'networkidle' });

    const citizenSha = 'b162d588b80ae90c2706ad110b47b754aa2916ed875284c957cb4483d293ddb9';
    const staffSha = '0965dcb9ae19dfc33f19e06d4861972bd782551caa714c9934e5ea1ded3072dd';

    await expect(page.getByText(citizenSha)).toBeVisible();
    await expect(page.getByText(staffSha)).toBeVisible();

    const citizenLink = page.getByRole('link', { name: /Download Klean Kakinada APK/i });
    const staffLink = page.getByRole('link', { name: /Download Staff APK/i });
    await expect(citizenLink).toHaveAttribute('href', '/downloads/klean-kakinada-v1.0.0.apk');
    await expect(staffLink).toHaveAttribute('href', '/downloads/kmc-sanitation-staff-v1.0.0.apk');

    // Perform actual HTTP downloads and validate exact byte length + SHA-256 hash
    const citizenResp = await page.request.get('/downloads/klean-kakinada-v1.0.0.apk');
    expect(citizenResp.status()).toBe(200);
    const citizenBytes = await citizenResp.body();
    expect(citizenBytes.byteLength).toBe(42216573);
    expect(createHash('sha256').update(citizenBytes).digest('hex')).toBe(citizenSha);

    const staffResp = await page.request.get('/downloads/kmc-sanitation-staff-v1.0.0.apk');
    expect(staffResp.status()).toBe(200);
    const staffBytes = await staffResp.body();
    expect(staffBytes.byteLength).toBe(42474847);
    expect(createHash('sha256').update(staffBytes).digest('hex')).toBe(staffSha);
  });
});
