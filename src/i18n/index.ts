// The entry point for locale code in a page or a component.

import { en, type MessageKey } from "./catalogue/en";
import { es } from "./catalogue/es";
import { ja } from "./catalogue/ja";
import { pt } from "./catalogue/pt";
import { zh } from "./catalogue/zh";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./routes";

export * from "./routes";
export type { MessageKey };

const catalogues: Record<Locale, Partial<Record<MessageKey, string>>> = { en, es, pt, zh, ja };

/** Give the locale of the current page. Pass `Astro.currentLocale`. */
export function resolveLocale(current: string | undefined): Locale {
  return isLocale(current) ? current : DEFAULT_LOCALE;
}

/**
 * Give the lookup function for one locale. A key that the locale does not
 * hold gives the English string.
 */
export function useTranslations(locale: Locale): (key: MessageKey) => string {
  const catalogue = catalogues[locale];
  return (key) => catalogue[key] ?? en[key];
}
