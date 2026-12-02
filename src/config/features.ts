import type { CapabilityItem } from '@/types/ecosystem';

/**
 * Feature readiness registry distinguishing currently implemented capabilities,
 * items under pilot preparation, and longer-term optional possibilities.
 */
export const ECOSYSTEM_CAPABILITIES: readonly CapabilityItem[] = [
  {
    id: 'citizen-geotag',
    tier: 'implemented',
    titleKey: 'features.items.citizenGeotag.title',
    summaryKey: 'features.items.citizenGeotag.summary',
  },
  {
    id: 'citizen-offline-drafts',
    tier: 'implemented',
    titleKey: 'features.items.citizenOfflineDrafts.title',
    summaryKey: 'features.items.citizenOfflineDrafts.summary',
  },
  {
    id: 'state-machine',
    tier: 'implemented',
    titleKey: 'features.items.stateMachine.title',
    summaryKey: 'features.items.stateMachine.summary',
  },
  {
    id: 'staff-offline-sync',
    tier: 'implemented',
    titleKey: 'features.items.staffOfflineSync.title',
    summaryKey: 'features.items.staffOfflineSync.summary',
  },
  {
    id: 'gis-control-room',
    tier: 'implemented',
    titleKey: 'features.items.gisControlRoom.title',
    summaryKey: 'features.items.gisControlRoom.summary',
  },
  {
    id: 'bilingual-mobile',
    tier: 'implemented',
    titleKey: 'features.items.bilingualMobile.title',
    summaryKey: 'features.items.bilingualMobile.summary',
  },
  {
    id: 'ward-verification',
    tier: 'in_development',
    titleKey: 'features.items.wardVerification.title',
    summaryKey: 'features.items.wardVerification.summary',
  },
  {
    id: 'signed-release-apks',
    tier: 'in_development',
    titleKey: 'features.items.signedReleaseApks.title',
    summaryKey: 'features.items.signedReleaseApks.summary',
  },
  {
    id: 'push-transports',
    tier: 'in_development',
    titleKey: 'features.items.pushTransports.title',
    summaryKey: 'features.items.pushTransports.summary',
  },
  {
    id: 'hotspot-trends',
    tier: 'future_possibility',
    titleKey: 'features.items.hotspotTrends.title',
    summaryKey: 'features.items.hotspotTrends.summary',
  },
  {
    id: 'advisory-research',
    tier: 'future_possibility',
    titleKey: 'features.items.advisoryResearch.title',
    summaryKey: 'features.items.advisoryResearch.summary',
  },
  {
    id: 'civic-integrations',
    tier: 'future_possibility',
    titleKey: 'features.items.civicIntegrations.title',
    summaryKey: 'features.items.civicIntegrations.summary',
  },
] as const;
