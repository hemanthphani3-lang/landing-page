import { useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Info,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BrandingImage } from '@/components/common/BrandingImage';
import { CivicReveal } from '@/components/common/MotionPrimitives';
import { APP_RELEASES } from '@/config/app-releases';
import type { AppReleaseConfig } from '@/types/ecosystem';

interface InstallStep {
  title: string;
  detail: string;
}

function ApkDistributionCard({ release }: { release: AppReleaseConfig }) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [unavailableOpen, setUnavailableOpen] = useState(false);

  const prefix = release.id === 'citizen' ? 'downloads.citizen' : 'downloads.staff';
  const brandingAsset = release.id === 'citizen' ? 'klean-kakinada-icon' : 'kmc-staff-icon';

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(release.sha256);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('failed');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    }
  };

  return (
    <article
      id={release.id}
      className="flex flex-col rounded-2xl border border-civic-line bg-white p-6 shadow-civic sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-civic-line pb-5">
        <div className="flex items-start gap-4">
          <BrandingImage
            asset={brandingAsset}
            alt={`${t(`${prefix}.name`)} icon`}
            width={68}
            height={68}
            displaySizes="68px"
            className="h-[68px] w-[68px] shrink-0 rounded-2xl border border-civic-line bg-white object-cover shadow-sm"
          />
          <div>
            <h2 className="text-xl font-extrabold text-civic-navy sm:text-2xl">
              {t(`${prefix}.name`)}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-civic-muted sm:text-sm">
              {t(`${prefix}.subtitle`)}
            </p>
            <div className="mt-2.5">
              {release.isAvailable ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-civic-green-border bg-civic-green-soft px-3 py-0.5 text-xs font-semibold text-civic-green-dark">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('downloads.status.available')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-900">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('downloads.status.pending')}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-civic-muted">{t(`${prefix}.description`)}</p>

      {release.requiresStaffAccount && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-semibold leading-relaxed text-amber-950">
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>{t('downloads.staff.notice')}</span>
          </div>
        </div>
      )}

      {/* Verified Android Package Metadata Table */}
      <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-civic-line bg-civic-surface p-4 text-xs sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.packageId')}</dt>
          <dd className="mt-0.5 break-all font-mono font-medium text-civic-navy">
            {release.packageName}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.version')}</dt>
          <dd className="mt-0.5 font-medium text-civic-ink">
            v{release.versionName} ({t('downloads.fields.versionCode')}: {release.versionCode})
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.fileSize')}</dt>
          <dd className="mt-0.5 font-medium text-civic-ink">
            {release.fileSizeDisplay} ({release.fileSizeBytes.toLocaleString()} bytes)
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.releaseDate')}</dt>
          <dd className="mt-0.5 font-medium text-civic-ink">{release.releaseDate}</dd>
        </div>
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.compatibility')}</dt>
          <dd className="mt-0.5 font-medium text-civic-ink">
            {release.androidMinimumVersion} · Target SDK {release.targetSdkVersion}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.artifactType')}</dt>
          <dd className="mt-0.5 font-medium text-civic-ink">
            {t(`downloads.artifactKinds.${release.inspectedArtifactKind}`)}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.abis')}</dt>
          <dd className="mt-0.5 font-mono text-civic-ink">{release.supportedAbis.join(', ')}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-civic-muted">{t('downloads.fields.permissions')}</dt>
          <dd className="mt-0.5 font-mono text-[11px] leading-relaxed text-civic-ink">
            {release.permissions.join(', ')}
          </dd>
        </div>
      </dl>

      {/* SHA-256 Checksum block */}
      <div className="mt-4 rounded-xl border border-civic-blue-border bg-civic-blue-soft/60 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-civic-navy">
            {t('downloads.fields.checksum')}
          </span>
          <button
            type="button"
            onClick={() => void handleCopyChecksum()}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-civic-blue-border bg-white px-2.5 py-1 text-xs font-semibold text-civic-navy transition-colors hover:bg-civic-surface"
          >
            {copyStatus === 'copied' ? (
              <Check className="h-3.5 w-3.5 text-civic-green" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {copyStatus === 'copied'
                ? t('common.copied')
                : copyStatus === 'failed'
                  ? t('common.copyFailed')
                  : t('downloads.fields.copyChecksum')}
            </span>
          </button>
        </div>
        <code className="mt-2 block break-all font-mono text-[11px] leading-relaxed text-civic-ink">
          {release.sha256}
        </code>
      </div>

      {/* CTA / Unavailable State */}
      <div className="mt-6 space-y-3">
        {release.isAvailable && release.apkUrl ? (
          <div className="space-y-2">
            <a
              href={release.apkUrl}
              download={release.versionedFilename}
              target={release.apkUrl.startsWith('http') ? '_blank' : undefined}
              rel={release.apkUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-civic-green px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-civic-green-dark"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(`${prefix}.cta`)}</span>
            </a>
            <p className="text-center font-mono text-[11px] text-civic-muted">
              {release.versionedFilename} · {release.fileSizeDisplay}
            </p>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setUnavailableOpen((prev) => !prev)}
              aria-expanded={unavailableOpen}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-civic-line bg-civic-surface px-5 py-3 text-sm font-bold text-civic-muted transition-colors hover:bg-slate-100"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>{t(`${prefix}.ctaDisabled`)}</span>
            </button>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-civic-muted">
              <p className="font-semibold text-civic-navy">{t('downloads.errorDialog.title')}</p>
              <p className="mt-1">
                {release.urlErrorReason === 'insecure_protocol' ||
                release.urlErrorReason === 'disallowed_scheme'
                  ? t('downloads.status.invalidUrlDetail')
                  : t('downloads.status.unavailableDetail')}
              </p>
              <AnimatePresence initial={false}>
                {unavailableOpen && (
                  <m.p
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-2 overflow-hidden font-medium text-civic-ink"
                  >
                    {t('downloads.errorDialog.body')}
                  </m.p>
                )}
              </AnimatePresence>
              <p className="mt-1.5 font-mono text-[11px] text-civic-navy">
                {t(`${prefix}.targetFilename`)}
              </p>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

/** Complete Download Center with real APK cards, checksums, and 6-step Android guide. */
export function DownloadCenterSection() {
  const { t } = useTranslation();
  const steps = t('downloads.guide.steps', { returnObjects: true }) as InstallStep[];
  const securityPoints = t('downloads.guide.securityPoints', {
    returnObjects: true,
  }) as string[];

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="civic-section bg-white">
        <div className="civic-container">
          <CivicReveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-civic-green">
                {t('downloads.eyebrow')}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
                {t('downloads.heading')}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-civic-muted">
                {t('downloads.intro')}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-civic-blue-border bg-civic-blue-soft p-4 text-xs leading-relaxed text-civic-navy sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
              <p>{t('downloads.artifactSourceNote')}</p>
            </div>
          </CivicReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <ApkDistributionCard release={APP_RELEASES.citizen} />
            <ApkDistributionCard release={APP_RELEASES.staff} />
          </div>

          {/* 6-step Android Installation Guide & Safety Rules */}
          <CivicReveal delay={0.08}>
            <div className="mt-14 rounded-2xl border border-civic-line bg-civic-surface p-6 sm:p-8">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-extrabold text-civic-navy">
                  {t('downloads.guide.heading')}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-civic-muted">
                  {t('downloads.guide.intro')}
                </p>
              </div>

              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-civic-line bg-white p-4 shadow-sm"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-civic-navy text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-civic-navy">{step.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-civic-muted">{step.detail}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-civic-green-border bg-white p-5 lg:col-span-7">
                  <div className="flex items-center gap-2 text-sm font-bold text-civic-navy">
                    <ShieldCheck className="h-5 w-5 text-civic-green" aria-hidden="true" />
                    <h3>{t('downloads.guide.securityHeading')}</h3>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-civic-ink sm:text-sm">
                    {securityPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-civic-green"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <Link
                      to="/download-safety"
                      className="text-xs font-bold text-civic-blue underline-offset-4 hover:underline"
                    >
                      {t('downloads.guide.safetyPageLink')} →
                    </Link>
                  </div>
                </div>

                <div className="rounded-xl border border-civic-line bg-white p-5 lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-civic-navy">
                    <Terminal className="h-4 w-4 text-civic-blue" aria-hidden="true" />
                    <span>{t('downloads.guide.checksumCommandLabel')}</span>
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-civic-navy-deep p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                    <code>
                      {`# Windows PowerShell\nGet-FileHash klean-kakinada-v1.0.0.apk -Algorithm SHA256\n\n# Linux / macOS\nsha256sum klean-kakinada-v1.0.0.apk`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </CivicReveal>
        </div>
      </section>
    </LazyMotion>
  );
}
