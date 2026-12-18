// The locale registry and the route registry. This file is the one place that
// says which locales exist and which routes each locale serves.
//
// Keep this file free of imports. astro.config.mjs, the pages, the tests and
// scripts/check-i18n.mjs all read it.

export const DEFAULT_LOCALE = "en";

export interface LocaleInfo {
  /** The name of the language, in that language. The locale switch shows it. */
  label: string;
  /** The flag that the locale switch shows beside the label. */
  flag: string;
  /** The value of the `lang` attribute and of the `hreflang` attribute. */
  htmlLang: string;
  /**
   * `true` shows the locale in the locale switch on every page. `false` keeps
   * the routes of the locale, but no page of a different locale links to them.
   */
  listed: boolean;
}

export const LOCALES = {
  en: { label: "English", flag: "🇺🇸", htmlLang: "en", listed: true },
  // The Spanish text is a machine translation. heuwels/lector#595 owns its review.
  es: { label: "Español", flag: "🇪🇸", htmlLang: "es", listed: true },
  // The text of the three locales below is a machine translation, with no review.
  // Brazil has the most speakers of Portuguese, so `pt` holds Brazilian Portuguese.
  pt: { label: "Português", flag: "🇧🇷", htmlLang: "pt-BR", listed: true },
  // Simplified Chinese.
  zh: { label: "简体中文", flag: "🇨🇳", htmlLang: "zh-Hans", listed: true },
  ja: { label: "日本語", flag: "🇯🇵", htmlLang: "ja", listed: true },
} as const satisfies Record<string, LocaleInfo>;

export type Locale = keyof typeof LOCALES;

export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];

/** The locales that have a URL prefix. The default locale has none. */
export const PREFIXED_LOCALES = LOCALE_CODES.filter((code) => code !== DEFAULT_LOCALE);

/**
 * The routes that a prefixed locale serves. Each key is the English path.
 * Each value lists the locales that have a finished translation of that route.
 *
 * A route in this list has a page under `/<locale>/`. That page shows the
 * English copy and a notice until its locale is in the value. A route that is
 * not in this list has an English URL only.
 *
 * The list is the subset that heuwels/lector#595 names. The blog, the
 * comparison pages and the docs serve a reader of English, so they stay out.
 */
export const LOCALISED_ROUTES: Record<string, Locale[]> = {
  "/": ["es", "pt", "zh", "ja"],
  "/pricing/": ["es", "pt", "zh", "ja"],
  "/checkout/": ["es", "pt", "zh", "ja"],
  "/methodology/": ["es", "pt", "zh", "ja"],
  "/learn/": ["es", "pt", "zh", "ja"],
  "/learn/how-to-learn-a-language-by-reading/": ["es", "pt", "zh", "ja"],
  "/learn/what-is-comprehensible-input/": ["es", "pt", "zh", "ja"],
  "/learn/what-is-sentence-mining/": ["es", "pt", "zh", "ja"],
  "/learn/spaced-repetition-explained/": ["es", "pt", "zh", "ja"],
  "/learn/frequency-based-vocabulary/": ["es", "pt", "zh", "ja"],
  "/privacy/": ["es", "pt", "zh", "ja"],
  "/terms/": ["es", "pt", "zh", "ja"],
  "/refunds/": ["es", "pt", "zh", "ja"],
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && Object.hasOwn(LOCALES, value);
}

/** Add the trailing slash that every built route has. */
export function normalisePath(pathname: string): string {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

/** Read the locale from a pathname. `/es/pricing/` gives `es`. */
export function localeOfPath(pathname: string): Locale {
  const first = normalisePath(pathname).split("/")[1];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** Remove the locale prefix. `/es/pricing/` gives `/pricing/`. */
export function englishPath(pathname: string): string {
  const path = normalisePath(pathname);
  const locale = localeOfPath(path);
  return locale === DEFAULT_LOCALE ? path : path.slice(locale.length + 1);
}

/** Does `locale` serve the route with this English path? */
export function hasRoute(path: string, locale: Locale): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  return Object.hasOwn(LOCALISED_ROUTES, normalisePath(path));
}

/** Does `locale` have a finished translation of this route? */
export function isTranslated(path: string, locale: Locale): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  return LOCALISED_ROUTES[normalisePath(path)]?.includes(locale) ?? false;
}

/**
 * Give the path of an internal link for `locale`. The result has the locale
 * prefix only when the locale serves that route. All other links go to the
 * English page. A link with a query, a fragment or a host passes unchanged.
 */
export function localisePath(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/")) return href;
  if (!Object.hasOwn(LOCALISED_ROUTES, href)) return href;
  return `/${locale}${href}`;
}

export interface Alternate {
  /** A locale code, or `x-default`. */
  hreflang: string;
  path: string;
}

/**
 * List the `hreflang` alternates of a route: one entry for each locale that
 * serves the route, and the English page as `x-default`.
 */
export function alternatesOf(pathname: string): Alternate[] {
  const path = englishPath(pathname);
  const alternates: Alternate[] = LOCALE_CODES.filter((code) => hasRoute(path, code)).map(
    (code) => ({ hreflang: LOCALES[code].htmlLang, path: localisePath(path, code) }),
  );
  alternates.push({ hreflang: "x-default", path });
  return alternates;
}
