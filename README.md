# KMC Clean City — Official Ecosystem Landing Website

> **Project Status**: KMC Clean City is a civic-technology Community Service Project (CSP) engineered for the Kakinada Municipal Corporation (KMC) sanitation domain. It is **not** currently an officially endorsed, adopted, or municipal-operated KMC portal unless formally authorized.

A standalone, bilingual (`English` | `తెలుగు`), accessible React + TypeScript + Vite landing website serving as the central gateway connecting the three applications of the **KMC Clean City** ecosystem:

1. **Klean Kakinada** — Citizen mobile application (`org.kmc.cleancity.kmc_citizen_app`).
2. **KMC Sanitation Staff** — Workforce mobile application (`org.kmc.cleancity.kmc_staff_app`).
3. **KMC Admin Portal** — Deployed municipal administration web portal.

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides (`.env.production` holds non-secret public configuration for CI and Vercel builds; never commit `.env` or `.env.local`):

| Variable                | Required      | Description                                                                                      |
| :---------------------- | :------------ | :----------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`         | Custom Domain | Canonical HTTPS URL for this landing site (enables `<link rel="canonical">`).                    |
| `VITE_ADMIN_PORTAL_URL` | Yes           | Deployed HTTPS URL of the KMC Admin Portal (`https://kmc-admin-csp-admin-web-ebon.vercel.app/`). |
| `VITE_CITIZEN_APK_URL`  | Yes           | Citizen APK path or HTTPS release URL (`/downloads/klean-kakinada-v1.0.0.apk`).                  |
| `VITE_STAFF_APK_URL`    | Yes           | Staff APK path or HTTPS release URL (`/downloads/kmc-sanitation-staff-v1.0.0.apk`).              |
| `VITE_SUPPORT_EMAIL`    | Optional      | Public project / technical support email address.                                                |
| `VITE_DEFAULT_LANGUAGE` | Optional      | Initial fallback language (`en` or `te`, defaults to `en`).                                      |

> **Security Rule**: All `VITE_*` variables are public client bundle values. Never put Supabase `service_role` keys, API secrets, or admin credentials here.

## Verified Release APK Artifacts (`public/downloads/`)

Both Android ARM64 + ARMv7 release packages were compiled from `Y:\CSP` with production Supabase compile-time configuration and verified via Android SDK `aapt2 dump badging` and SHA-256 verification:

| App                      | Package ID                          | Version       | Size                            | SHA-256                                                            |
| :----------------------- | :---------------------------------- | :------------ | :------------------------------ | :----------------------------------------------------------------- |
| **Klean Kakinada**       | `org.kmc.cleancity.kmc_citizen_app` | `1.0.0` (`1`) | `40.26 MB` (`42,216,573` bytes) | `b162d588b80ae90c2706ad110b47b754aa2916ed875284c957cb4483d293ddb9` |
| **KMC Sanitation Staff** | `org.kmc.cleancity.kmc_staff_app`   | `1.0.0` (`1`) | `40.51 MB` (`42,474,847` bytes) | `0965dcb9ae19dfc33f19e06d4861972bd782551caa714c9934e5ea1ded3072dd` |

> **Signing Note**: As configured in `Y:\CSP\apps\*\android\app\build.gradle.kts`, these pilot release APKs use the project's default signing configuration. Before Google Play or formal municipal rollout, configure a dedicated release upload keystore.

## Development & Verification Commands

```bash
npm install
npm run dev          # Start Vite development server
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint + jsx-a11y checks
npm run format:check # Prettier formatting check
npm run test         # Vitest unit & RTL component tests
npm run build        # Production build (dist/)
npm run test:e2e     # Playwright E2E, APK HTTP download & SHA-256, responsive & WCAG 2.2 AA tests
```

## Deployment Checklist (Vercel + Custom Domain)

1. Connect `https://github.com/hemanthphani3-lang/landing-page` in Vercel (`vercel.json` configures APK headers, strict CSP/HSTS/X-Frame-Options headers, and SPA rewrites).
2. Confirm `VITE_ADMIN_PORTAL_URL`, `VITE_CITIZEN_APK_URL`, `VITE_STAFF_APK_URL`, and an institutional `VITE_SUPPORT_EMAIL` in Vercel Environment Variables.
3. Attach your custom domain (`VITE_SITE_URL`), configure DNS records, and verify HTTPS enforcement.
4. Update `public/sitemap.xml` `<loc>` entries to full `https://...` URLs matching `VITE_SITE_URL`.
5. Run production smoke checks across `/`, `/downloads`, `/about`, `/privacy`, English/Telugu toggles, and real Android APK installation.
