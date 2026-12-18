// The locale dimension of the `learn` content collection.
//
// An English article lives at src/content/learn/<slug>.md.
// A translation lives at src/content/learn/<locale>/<slug>.md.

import { getCollection, type CollectionEntry } from "astro:content";
import { DEFAULT_LOCALE, PREFIXED_LOCALES, type Locale } from "./routes";

export interface LearnArticle {
  /** The slug in the URL. It is the same in every locale. */
  slug: string;
  entry: CollectionEntry<"learn">;
  /** `true` when the locale has no translation and `entry` is the English article. */
  isFallback: boolean;
}

function translationLocale(id: string): Locale | undefined {
  return PREFIXED_LOCALES.find((code) => id.startsWith(`${code}/`));
}

/**
 * List the `learn` articles for one locale, in index order. Each English
 * article gives one result. The result holds the translation when the locale
 * has one, and the English article when it does not.
 */
export async function getLearnArticles(locale: Locale): Promise<LearnArticle[]> {
  const all = await getCollection("learn");
  const english = all.filter((entry) => translationLocale(entry.id) === undefined);
  return english
    .map((entry) => {
      const translation =
        locale === DEFAULT_LOCALE
          ? undefined
          : all.find((candidate) => candidate.id === `${locale}/${entry.id}`);
      return {
        slug: entry.id,
        entry: translation ?? entry,
        isFallback: locale !== DEFAULT_LOCALE && !translation,
      };
    })
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}
