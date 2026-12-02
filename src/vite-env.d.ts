/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_ADMIN_PORTAL_URL?: string;
  readonly VITE_CITIZEN_APK_URL?: string;
  readonly VITE_STAFF_APK_URL?: string;
  readonly VITE_SUPPORT_EMAIL?: string;
  readonly VITE_DEFAULT_LANGUAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
