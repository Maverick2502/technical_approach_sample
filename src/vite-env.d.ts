/// <reference types="vite/client" />

interface ImportMetaEnv {
  MODE: "development" | "production" | "test";
  DEV: boolean;
  PROD: boolean;
  SSR: boolean;
  VITE_BASE_URL: string;
  VITE_BASE_REMOTE: string;
  [key: string]: string | boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
