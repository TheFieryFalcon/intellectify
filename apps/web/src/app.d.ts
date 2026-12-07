/// <reference types="@sveltejs/kit" />
interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_LOCAL_MODE?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
declare namespace svelteHTML {
  interface IntrinsicElements {
    "math-field": Record<string, unknown>;
  }
}
declare global {
  namespace App {
    interface PageData {
      /** The page's title for link previews and its description for search results (SPEC §16.5b); the layout falls back to the site's. */
      meta?: { title?: string; description?: string };
    }
  }
  /** Deploy context: "production", "deploy-preview", or "dev" locally (vite.config.ts, backend/deploy-context.ts). */
  const __DEPLOY_CONTEXT__: string;
}
export {};
