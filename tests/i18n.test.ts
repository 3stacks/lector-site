import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALISED_ROUTES,
  alternatesOf,
  englishPath,
  hasRoute,
  isTranslated,
  localeOfPath,
  localisePath,
} from '../src/i18n/routes.ts';
import { applyOverlay, applyOverlayToList, applyOverlayToRecord } from '../src/i18n/overlay.ts';
import { en } from '../src/i18n/catalogue/en.ts';
import { es } from '../src/i18n/catalogue/es.ts';

test('English is the default locale and Spanish is the second locale', () => {
  assert.equal(DEFAULT_LOCALE, 'en');
  assert.deepEqual(Object.keys(LOCALES), ['en', 'es']);
});

test('each localised route is an English path with both slashes', () => {
  for (const path of Object.keys(LOCALISED_ROUTES)) {
    assert.match(path, /^\/([a-z0-9-]+\/)*$/);
    assert.equal(localeOfPath(path), 'en', `${path} must not carry a locale prefix`);
  }
});

test('a path gives its locale and its English path', () => {
  assert.equal(localeOfPath('/'), 'en');
  assert.equal(localeOfPath('/pricing/'), 'en');
  assert.equal(localeOfPath('/es/'), 'es');
  assert.equal(localeOfPath('/es'), 'es');
  assert.equal(localeOfPath('/es/pricing/'), 'es');
  // A path that starts with the letters of a locale is not a locale path.
  assert.equal(localeOfPath('/esperanto/'), 'en');
  assert.equal(englishPath('/es/'), '/');
  assert.equal(englishPath('/es/pricing/'), '/pricing/');
  assert.equal(englishPath('/es/checkout'), '/checkout/');
  assert.equal(englishPath('/pricing/'), '/pricing/');
});

test('a link gets the locale prefix only when the locale serves the route', () => {
  assert.equal(localisePath('/pricing/', 'en'), '/pricing/');
  assert.equal(localisePath('/pricing/', 'es'), '/es/pricing/');
  assert.equal(localisePath('/', 'es'), '/es/');
  assert.equal(localisePath('/blog/', 'es'), '/blog/');
  assert.equal(localisePath('https://example.com/', 'es'), 'https://example.com/');
});

test('the blog and the comparison pages have no Spanish route', () => {
  assert.equal(hasRoute('/blog/', 'es'), false);
  assert.equal(hasRoute('/vs/lingq/', 'es'), false);
  assert.equal(hasRoute('/blog/', 'en'), true);
  assert.equal(hasRoute('/pricing/', 'es'), true);
});

test('English is always translated', () => {
  assert.equal(isTranslated('/pricing/', 'en'), true);
  assert.equal(isTranslated('/blog/', 'es'), false);
});

test('the alternates list each locale that serves the route, then x-default', () => {
  assert.deepEqual(alternatesOf('/es/pricing/'), [
    { hreflang: 'en', path: '/pricing/' },
    { hreflang: 'es', path: '/es/pricing/' },
    { hreflang: 'x-default', path: '/pricing/' },
  ]);
  assert.deepEqual(alternatesOf('/blog/'), [
    { hreflang: 'en', path: '/blog/' },
    { hreflang: 'x-default', path: '/blog/' },
  ]);
});

test('the Spanish catalogue holds only keys of the English catalogue', () => {
  for (const key of Object.keys(es)) {
    assert.ok(Object.hasOwn(en, key), `${key} is not a key of the English catalogue`);
  }
});

test('an overlay replaces only the fields that it holds', () => {
  const base = { slug: 'a', name: 'Name', note: 'Note', tags: ['x', 'y'], inner: { a: 1, b: 2 } };
  const merged = applyOverlay(base, { name: 'Nombre', tags: ['z'], inner: { b: 3 } });
  assert.deepEqual(merged, {
    slug: 'a',
    name: 'Nombre',
    note: 'Note',
    tags: ['z'],
    inner: { a: 1, b: 3 },
  });
  assert.equal(base.name, 'Name');
  assert.equal(applyOverlay(base, undefined), base);
});

test('an overlay applies to a list by slug and to a record by key', () => {
  const list = [
    { slug: 'a', name: 'A' },
    { slug: 'b', name: 'B' },
  ];
  assert.deepEqual(applyOverlayToList(list, { b: { name: 'Be' } }), [
    { slug: 'a', name: 'A' },
    { slug: 'b', name: 'Be' },
  ]);
  assert.equal(applyOverlayToList(list, undefined), list);
  assert.deepEqual(applyOverlayToRecord({ a: { name: 'A' } }, { a: { name: 'Ah' } }), {
    a: { name: 'Ah' },
  });
});
