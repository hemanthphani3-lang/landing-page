import { AlertTriangle, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/cn';

interface AdminPortalLinkProps {
  label?: string;
  variant?: 'button' | 'outline' | 'text' | 'footer';
  className?: string;
  showUnavailableBanner?: boolean;
}

/**
 * Safely renders the external KMC Admin Portal link only after validating that
 * VITE_ADMIN_PORTAL_URL is a clean HTTPS destination (never reading query params).
 */
export function AdminPortalLink({
  label,
  variant = 'button',
  className,
  showUnavailableBanner = false,
}: AdminPortalLinkProps) {
  const { t } = useTranslation();
  const displayLabel = label ?? t('adminAccess.cta');
  const { url, isAvailable, errorReason } = SITE_CONFIG.adminPortal;

  if (!isAvailable || !url) {
    if (showUnavailableBanner) {
      return (
        <div
          role="alert"
          className={cn(
            'rounded-xl border border-amber-300 bg-amber-50 p-4 text-left text-sm text-amber-950',
            className,
          )}
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">{t('adminAccess.unavailableTitle')}</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                {errorReason === 'insecure_protocol' || errorReason === 'disallowed_scheme'
                  ? t('adminAccess.invalidProtocolBody')
                  : t('adminAccess.unavailableBody')}
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <span
        aria-disabled="true"
        className={cn(
          'inline-flex items-center gap-1.5 text-sm font-medium text-civic-muted opacity-80',
          className,
        )}
      >
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          {displayLabel} ({t('common.unavailable')})
        </span>
      </span>
    );
  }

  const baseStyles = {
    button:
      'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-civic-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-civic-navy-deep',
    outline:
      'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-civic-navy bg-white px-5 py-2.5 text-sm font-semibold text-civic-navy transition-colors hover:bg-civic-blue-soft',
    text: 'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-civic-navy underline-offset-4 hover:text-civic-blue hover:underline',
    footer:
      'inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white',
  } as const;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${displayLabel} (${t('common.opensNewTab')})`}
      className={cn(baseStyles[variant], className)}
    >
      <span>{displayLabel}</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}
