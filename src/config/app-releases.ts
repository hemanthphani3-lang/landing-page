import { validateApkDownloadUrl } from '@/lib/url-security';
import { SITE_CONFIG } from '@/config/site';
import type { AppReleaseConfig } from '@/types/ecosystem';

const isDev = import.meta.env.DEV;

const citizenUrlCheck = validateApkDownloadUrl(import.meta.env.VITE_CITIZEN_APK_URL, {
  allowLocalhostInDev: isDev,
});

const staffUrlCheck = validateApkDownloadUrl(import.meta.env.VITE_STAFF_APK_URL, {
  allowLocalhostInDev: isDev,
});

/**
 * Verified Android release APK metadata extracted directly from the built
 * Flutter ARM64+ARMv7 release packages in `public/downloads/` via Android SDK
 * `aapt2 dump badging` and SHA-256 cryptographic hashing.
 */
export const APP_RELEASES: Record<'citizen' | 'staff', AppReleaseConfig> = {
  citizen: {
    id: 'citizen',
    appNameKey: 'citizen',
    androidManifestLabel: 'Klean Kakinada',
    iconPath: SITE_CONFIG.brandingAssets.citizenIcon,
    packageName: 'org.kmc.cleancity.kmc_citizen_app',
    versionName: '1.0.0',
    versionCode: 1,
    releaseDate: '2026-12-02',
    fileSizeBytes: 42216573,
    fileSizeDisplay: '40.26 MB',
    androidMinimumVersion: 'Android 7.0 (API 24)',
    targetSdkVersion: 36,
    supportedAbis: ['arm64-v8a', 'armeabi-v7a'],
    permissions: [
      'INTERNET',
      'ACCESS_NETWORK_STATE',
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'CAMERA',
    ],
    sha256: 'b162d588b80ae90c2706ad110b47b754aa2916ed875284c957cb4483d293ddb9',
    versionedFilename: 'klean-kakinada-v1.0.0.apk',
    inspectedArtifactKind: 'release_build_pilot_key',
    apkUrl: citizenUrlCheck.sanitizedUrl,
    urlErrorReason: citizenUrlCheck.reason,
    isAvailable: citizenUrlCheck.isValid,
    requiresStaffAccount: false,
  },
  staff: {
    id: 'staff',
    appNameKey: 'staff',
    androidManifestLabel: 'Klean Kakinada Staff',
    iconPath: SITE_CONFIG.brandingAssets.staffIcon,
    packageName: 'org.kmc.cleancity.kmc_staff_app',
    versionName: '1.0.0',
    versionCode: 1,
    releaseDate: '2026-12-02',
    fileSizeBytes: 42474847,
    fileSizeDisplay: '40.51 MB',
    androidMinimumVersion: 'Android 7.0 (API 24)',
    targetSdkVersion: 36,
    supportedAbis: ['arm64-v8a', 'armeabi-v7a'],
    permissions: [
      'INTERNET',
      'ACCESS_NETWORK_STATE',
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'CAMERA',
    ],
    sha256: '0965dcb9ae19dfc33f19e06d4861972bd782551caa714c9934e5ea1ded3072dd',
    versionedFilename: 'kmc-sanitation-staff-v1.0.0.apk',
    inspectedArtifactKind: 'release_build_pilot_key',
    apkUrl: staffUrlCheck.sanitizedUrl,
    urlErrorReason: staffUrlCheck.reason,
    isAvailable: staffUrlCheck.isValid,
    requiresStaffAccount: true,
  },
};
