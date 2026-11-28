/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APPS_SCRIPT_URL?: string
  readonly VITE_APP_TOKEN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// id único gerado a cada build (ver vite.config.ts) — usado para detectar
// quando o aparelho está rodando uma versão antiga em cache.
declare const __BUILD_ID__: string
