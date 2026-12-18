// The Spanish overlay for ../../languages.ts, keyed by the language slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {};
