// Checks the locale output of a finished build. Run `pnpm build` first.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  LOCALES,
  LOCALISED_ROUTES,
  PREFIXED_LOCALES,
  alternatesOf,
  englishPath,
  isTranslated,
  localeOfPath,
} from '../src/i18n/routes.ts';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://lector.dev';

assert.ok(existsSync(`${DIST}index.html`), 'dist/ is absent. Run `pnpm build` first.');

/** Each built page: its URL path and its HTML. A redirect stub is not a page. */
const pages = globSync('**/index.html', { cwd: DIST })
  .map((file) => ({
    path: `/${file.replace(/index\.html$/, '')}`,
    html: readFileSync(`${DIST}${file}`, 'utf8'),
  }))
  .filter((page) => !/<meta http-equiv="refresh"/i.test(page.html));

function hreflangOf(html: string): { hreflang: string; href: string }[] {
  return [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(
    (match) => ({ hreflang: match[1], href: match[2] }),
  );
}

test('each prefixed locale builds the routes in the registry, and no others', () => {
  for (const locale of PREFIXED_LOCALES) {
    const built = pages
      .filter((page) => localeOfPath(page.path) === locale)
      .map((page) => englishPath(page.path))
      .sort();
    assert.deepEqual(built, Object.keys(LOCALISED_ROUTES).sort());
  }
});

test('each page emits one hreflang tag per locale that serves it, and x-default', () => {
  for (const page of pages) {
    const expected = alternatesOf(page.path).map((alternate) => ({
      hreflang: alternate.hreflang,
      href: `${SITE}${alternate.path}`,
    }));
    assert.deepEqual(hreflangOf(page.html), expected, page.path);
  }
});

test('each localised route emits one hreflang tag for each locale', () => {
  const localised = pages.filter((page) => Object.hasOwn(LOCALISED_ROUTES, englishPath(page.path)));
  assert.equal(localised.length, Object.keys(LOCALISED_ROUTES).length * Object.keys(LOCALES).length);
  for (const page of localised) {
    const codes = hreflangOf(page.html).map((alternate) => alternate.hreflang);
    for (const info of Object.values(LOCALES)) {
      assert.ok(codes.includes(info.htmlLang), `${page.path} has no hreflang for ${info.htmlLang}`);
    }
  }
});

test('each page sets its lang, its canonical URL and its fallback notice from the registry', () => {
  for (const page of pages) {
    const locale = localeOfPath(page.path);
    const english = englishPath(page.path);
    const translated = isTranslated(english, locale);

    assert.ok(page.html.includes(`<html lang="${LOCALES[locale].htmlLang}">`), page.path);

    const canonical = page.html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
    assert.equal(canonical, `${SITE}${translated ? page.path : english}`, page.path);

    assert.equal(page.html.includes('data-fallback-notice'), !translated, page.path);
  }
});

test('the sitemap lists each page of each locale, with one alternate per locale', () => {
  const sitemap = readFileSync(`${DIST}sitemap-0.xml`, 'utf8');
  const entries = new Map(
    [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)].map((match) => [
      match[1].match(/<loc>(.*?)<\/loc>/)?.[1],
      match[1],
    ]),
  );
  for (const page of pages) {
    const entry = entries.get(`${SITE}${page.path}`);
    assert.ok(entry !== undefined, `${page.path} is not in the sitemap`);
    const alternates = alternatesOf(page.path).filter((a) => a.hreflang !== 'x-default');
    if (alternates.length < 2) continue;
    for (const alternate of alternates) {
      assert.ok(
        entry.includes(
          `<xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${SITE}${alternate.path}"/>`,
        ),
        `${page.path} has no sitemap alternate for ${alternate.hreflang}`,
      );
    }
  }
});
