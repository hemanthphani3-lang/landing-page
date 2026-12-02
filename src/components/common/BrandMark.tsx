import { BrandingImage } from '@/components/common/BrandingImage';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/cn';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  tagline?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
} as const;

/** Renders the official unmodified KMC Clean City logo paired with the ecosystem title. */
export function BrandMark({
  size = 'md',
  showTagline = false,
  tagline,
  className,
}: BrandMarkProps) {
  return (
    <div className={cn('inline-flex min-w-0 items-center gap-2 sm:gap-3', className)}>
      <BrandingImage
        asset="kmc-clean-city-logo"
        alt="KMC Clean City logo"
        width={48}
        height={48}
        displaySizes="48px"
        className={cn(
          'shrink-0 rounded-xl border border-civic-line bg-white object-contain shadow-sm',
          SIZE_CLASSES[size],
        )}
      />
      <div className="min-w-0">
        <span className="block truncate text-sm font-extrabold tracking-tight text-civic-navy sm:text-lg">
          {SITE_CONFIG.brandName}
        </span>
        {showTagline && tagline && (
          <span className="block truncate text-xs font-medium text-civic-muted">{tagline}</span>
        )}
      </div>
    </div>
  );
}
