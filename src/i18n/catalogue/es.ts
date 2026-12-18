// The Spanish catalogue of the shared chrome.
//
// MACHINE TRANSLATED. No native speaker reviewed these strings.
// heuwels/lector#595 owns the review. Do not set `listed` to `true` for `es`
// in ../routes.ts before that review.
//
// A key that is absent here shows the English string. `header.signup` is
// absent on purpose: it names a price, and heuwels/lector#595 says that a
// translated price needs a check against heuwels/lector#227.

import type { MessageKey } from "./en";

export const es: Partial<Record<MessageKey, string>> = {
  "nav.docs": "Documentación",
  "nav.languages": "Idiomas",
  "nav.useCases": "Casos de uso",
  "nav.compare": "Comparar",
  "nav.pricing": "Precios",

  "header.github": "Lector en GitHub",
  "header.discord": "Lector en Discord",
  "header.login": "Iniciar sesión",
  "header.openMenu": "Abrir el menú",
  "header.closeMenu": "Cerrar el menú",

  "footer.tagline":
    "Un lector autoalojado para aprender idiomas con los textos que de verdad quieres leer.",
  "footer.explore": "Explorar",
  "footer.docs": "Documentación",
  "footer.languages": "Idiomas",
  "footer.pricing": "Precios",
  "footer.comparisons": "Comparaciones",
  "footer.roadmap": "Hoja de ruta",
  "footer.useCases": "Casos de uso",
  "footer.offline": "Sin conexión y en zonas remotas",
  "footer.heritage": "Hablantes de herencia",
  "footer.anki": "Usuarios de Anki",
  "footer.greekHebrew": "Griego y hebreo",
  "footer.learn": "Aprender",
  "footer.learnByReading": "Aprender leyendo",
  "footer.methodology": "Metodología",
  "footer.blog": "Blog",
  "footer.referenceData": "Datos de referencia",
  "footer.modelEval": "Evaluación de modelos",
  "footer.community": "Comunidad",
  "footer.contact": "Contacto",
  "footer.support": "Apoyo",
  "footer.funding": "Financiación",
  "footer.terms": "Términos",
  "footer.privacy": "Privacidad",
  "footer.refunds": "Reembolsos",
  "footer.complaints": "Reclamaciones",
  "footer.latin": "«lector» en latín",
  "footer.builtBy": "Creado por",

  "theme.toggle": "Cambiar al modo oscuro o claro",

  "locale.switch": "Idioma",
  "fallback.notice":
    "Esta página todavía no está disponible en español. Se muestra la página en inglés.",
};
