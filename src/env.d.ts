/// <reference path="../.astro/types.d.ts" />
/// <reference types="@vite-pwa/astro" />
interface ImportMetaEnv {}
interface ImportMeta { readonly env: ImportMetaEnv; }

declare namespace App {
  interface Locals {
    runtime: {
      env: {
        DB: import('@cloudflare/workers-types').D1Database;
        [key: string]: unknown;
      };
      [key: string]: unknown;
    };
  }
}
