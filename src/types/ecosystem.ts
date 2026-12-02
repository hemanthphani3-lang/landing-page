export type LanguageCode = 'en' | 'te';

export type AppId = 'citizen' | 'staff' | 'admin';

export type FeatureMaturityTier = 'implemented' | 'in_development' | 'future_possibility';

export interface SafeUrlValidationResult {
  isValid: boolean;
  sanitizedUrl: string | null;
  reason: 'empty' | 'invalid_format' | 'insecure_protocol' | 'disallowed_scheme' | null;
}

export interface NavLinkConfig {
  id: 'home' | 'ecosystem' | 'howItWorks' | 'cityImpact' | 'downloads' | 'about' | 'contact';
  path: string;
}

export interface LegalLinkConfig {
  id: 'privacy' | 'terms' | 'downloadSafety' | 'accessibility';
  path: string;
}

export interface AppReleaseConfig {
  id: 'citizen' | 'staff';
  appNameKey: 'citizen' | 'staff';
  androidManifestLabel: string;
  iconPath: string;
  packageName: string;
  versionName: string;
  versionCode: number;
  releaseDate: string;
  fileSizeBytes: number;
  fileSizeDisplay: string;
  androidMinimumVersion: string;
  targetSdkVersion: number;
  supportedAbis: readonly string[];
  permissions: readonly string[];
  sha256: string;
  versionedFilename: string;
  inspectedArtifactKind: 'pilot_debug_apk' | 'release_build_pilot_key' | 'signed_release_apk';
  apkUrl: string | null;
  urlErrorReason: SafeUrlValidationResult['reason'];
  isAvailable: boolean;
  requiresStaffAccount: boolean;
}

export interface CapabilityItem {
  id: string;
  tier: FeatureMaturityTier;
  titleKey: string;
  summaryKey: string;
}
