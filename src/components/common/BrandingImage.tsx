import type { ImgHTMLAttributes } from 'react';

type BrandingAssetKey =
  | 'kmc-clean-city-logo'
  | 'kmc-admin-icon'
  | 'klean-kakinada-icon'
  | 'kmc-staff-icon'
  | 'kmc-clean-city-icon';

const ASSET_MAP: Record<BrandingAssetKey, { fallback: string; webp128: string; webp256?: string }> =
  {
    'kmc-clean-city-logo': {
      fallback: '/assets/branding/kmc-clean-city-logo.png',
      webp128: '/assets/branding/kmc-clean-city-logo-128.webp',
      webp256: '/assets/branding/kmc-clean-city-logo-256.webp',
    },
    'kmc-admin-icon': {
      fallback: '/assets/branding/kmc-admin-icon.png',
      webp128: '/assets/branding/kmc-admin-icon-128.webp',
      webp256: '/assets/branding/kmc-admin-icon-256.webp',
    },
    'klean-kakinada-icon': {
      fallback: '/assets/branding/klean-kakinada-icon.jpg',
      webp128: '/assets/branding/klean-kakinada-icon-128.webp',
      webp256: '/assets/branding/klean-kakinada-icon-256.webp',
    },
    'kmc-staff-icon': {
      fallback: '/assets/branding/kmc-staff-icon.jpg',
      webp128: '/assets/branding/kmc-staff-icon-128.webp',
      webp256: '/assets/branding/kmc-staff-icon-256.webp',
    },
    'kmc-clean-city-icon': {
      fallback: '/assets/branding/kmc-clean-city-icon.png',
      webp128: '/assets/branding/kmc-clean-city-icon-128.webp',
    },
  };

interface BrandingImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  asset: BrandingAssetKey;
  displaySizes?: string;
}

/**
 * Renders responsive WebP thumbnails alongside unmodified original branding files
 * for fast mobile delivery and crisp high-DPI presentation.
 */
export function BrandingImage({
  asset,
  displaySizes = '(max-width: 640px) 64px, 96px',
  alt,
  decoding = 'async',
  ...imgProps
}: BrandingImageProps) {
  const entry = ASSET_MAP[asset];
  const srcSet = entry.webp256
    ? `${entry.webp128} 128w, ${entry.webp256} 256w`
    : `${entry.webp128} 128w`;

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={displaySizes} />
      <img src={entry.fallback} alt={alt} decoding={decoding} {...imgProps} />
    </picture>
  );
}
