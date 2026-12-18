// The Spanish overlay for ../../languages.ts, keyed by the language slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.
//
// MACHINE TRANSLATED. No native speaker reviewed these strings.
//
// Each `name` has the form `<language> → inglés`. The Spanish home page reads
// that form: it removes ` → inglés` for the interest form, and it takes the
// text before the arrow for the link text. Keep the form unchanged.
//
// The home page shows the entries with the status "complete" and the status
// "coming-soon". The entries with the status "partial" have no name here.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {
  mandarin: { name: "Mandarín → inglés" },
  hindi: { name: "Hindi → inglés" },
  spanish: { name: "Español → inglés" },
  arabic: { name: "Árabe → inglés" },
  french: { name: "Francés → inglés" },
  bengali: { name: "Bengalí → inglés" },
  portuguese: { name: "Portugués → inglés" },
  russian: { name: "Ruso → inglés" },
  indonesian: { name: "Indonesio → inglés" },
  german: { name: "Alemán → inglés" },
  turkish: { name: "Turco → inglés" },
  italian: { name: "Italiano → inglés" },
  polish: { name: "Polaco → inglés" },
  ukrainian: { name: "Ucraniano → inglés" },
  dutch: { name: "Neerlandés → inglés" },
  afrikaans: { name: "Afrikáans → inglés" },
  czech: { name: "Checo → inglés" },
  swedish: { name: "Sueco → inglés" },
  "modern-greek": { name: "Griego moderno → inglés" },
  hungarian: { name: "Húngaro → inglés" },
  "modern-hebrew": { name: "Hebreo moderno → inglés" },
  finnish: { name: "Finés → inglés" },
  esperanto: { name: "Esperanto → inglés" },
  "koine-greek": { name: "Griego koiné → inglés" },
  "biblical-hebrew": { name: "Hebreo bíblico → inglés" },
  latin: { name: "Latín → inglés" },
  vietnamese: { name: "Vietnamita → inglés" },
  tagalog: { name: "Tagalo → inglés" },
  romanian: { name: "Rumano → inglés" },
  danish: { name: "Danés → inglés" },
  slovak: { name: "Eslovaco → inglés" },
  irish: { name: "Irlandés → inglés" },
  welsh: { name: "Galés → inglés" },
  "scottish-gaelic": { name: "Gaélico escocés → inglés" },
};
