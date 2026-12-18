// The Spanish catalogue of the shared chrome.
//
// MACHINE TRANSLATED. No native speaker reviewed these strings.
// heuwels/lector#595 owns the review. Do not set `listed` to `true` for `es`
// in ../routes.ts before that review.
//
// A key that is absent here shows the English string. `header.signup` names
// a price. Keep its figure the same as the figure in the English catalogue.

import type { MessageKey } from "./en";

export const es: Partial<Record<MessageKey, string>> = {
  "nav.docs": "Documentación",
  "nav.languages": "Idiomas",
  "nav.useCases": "Casos de uso",
  "nav.compare": "Comparar",
  "nav.pricing": "Precios",

  "header.github": "Lector en GitHub",
  "header.discord": "Lector en Discord",
  "header.signup": "Prueba Cloud por $1",
  "header.login": "Iniciar sesión",
  "header.openMenu": "Abrir el menú",
  "header.closeMenu": "Cerrar el menú",

  "footer.tagline":
    "Un lector que alojas tú, para aprender idiomas con los textos que de verdad quieres leer.",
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

  // The layout of a `learn` article.
  "learn.breadcrumb": "aprender",
  "learn.breadcrumbName": "Aprender",
  "learn.faqHeading": "Preguntas frecuentes",
  "learn.keepReading": "Sigue leyendo",

  // The language interest form. `{count}` and `{language}` are arguments.
  "notify.heading": "¿Qué idioma quieres que añadamos?",
  "notify.blurb":
    "Elige un idioma y te escribiremos una sola vez, el día que esté listo. Sin boletín.",
  "notify.buildOrder":
    "El orden en que los creamos sale de esta lista. ¿Quieres comentarlo? Únete al servidor de",
  "notify.language": "Idioma",
  "notify.another": "Otro idioma",
  "notify.which": "¿Qué idioma?",
  "notify.email": "Correo electrónico",
  "notify.emailPlaceholder": "tu@ejemplo.com",
  "notify.note": "¿Qué quieres leer?",
  "notify.optional": "(opcional)",
  "notify.notePlaceholder": "Sitios de noticias y novelas de nivel B1, más o menos.",
  "notify.submit": "Avísame",
  "notify.keep": "Guardamos tu dirección solo para este aviso. Lee la",
  "notify.privacyPolicy": "política de privacidad",
  "notify.noscriptBefore": "Este formulario necesita JavaScript. Pide un idioma en el servidor de",
  "notify.noscriptAfter": ".",
  "notify.waiting": "{count} en espera",
  "notify.needEmail": "Escribe tu correo electrónico.",
  "notify.needLanguage": "Dinos qué idioma quieres.",
  "notify.wait": "Espera un momento…",
  "notify.error": "Se ha producido un error. Inténtalo de nuevo.",
  "notify.thatLanguage": "ese idioma",
  "notify.thanks": "Gracias. Te escribiremos cuando {language} esté listo.",
  "notify.alsoOne": "{count} persona más lo quiere.",
  "notify.alsoMany": "{count} personas más lo quieren.",

  // The image zoom.
  "zoom.dialog": "Imagen ampliada",
  "zoom.close": "Cerrar",
  "zoom.hint": "haz clic para ampliar",
};
