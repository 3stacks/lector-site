// The Spanish overlay for ../../comparisons.ts, keyed by the competitor slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.

import type { Overlay } from "../../../i18n/overlay";
import type { Comparison } from "../../comparisons";

export const comparisons: Record<string, Overlay<Comparison>> = {};
