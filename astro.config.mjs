// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { DEFAULT_LOCALE, LOCALES, LOCALE_CODES } from "./src/i18n/routes.ts";

// Static site (default), built to dist/ and deployed to Cloudflare Pages.
// Tailwind CSS v4 is wired in via the official Vite plugin; the theme lives in
// src/styles/global.css (@theme), imported by layouts/Base.astro.
export default defineConfig({
  output: "static",
  site: "https://lector.dev",
  // The former /eval/ page is now a blog post; keep the old URL working.
  redirects: {
    "/eval": "/blog/local-llm-translation-eval/",
  },
  // English is the default locale and has no URL prefix. Each other locale
  // lives under /<locale>/. src/i18n/routes.ts lists the locales and the routes
  // that a prefixed locale serves. No automatic fallback is set here: that
  // option builds a copy of all the English routes under each locale.
  i18n: {
    locales: LOCALE_CODES,
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: false },
  },
  // Emits /sitemap-index.xml (+ /sitemap-0.xml); referenced from public/robots.txt.
  // The `i18n` option adds one `xhtml:link` alternate per locale to each route
  // that more than one locale serves.
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(
          LOCALE_CODES.map((code) => [code, LOCALES[code].htmlLang]),
        ),
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
