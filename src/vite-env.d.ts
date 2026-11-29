/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public reCAPTCHA v3 site key registered with Firebase App Check. */
  readonly VITE_RECAPTCHA_V3_SITE_KEY?: string;
  /** Local development only: App Check debug token ("true" to let the SDK generate one). */
  readonly VITE_APPCHECK_DEBUG_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
