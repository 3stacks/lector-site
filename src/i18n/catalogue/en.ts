// The English catalogue of the shared chrome: the header, the footer and the
// navigation. English is the source. Each other catalogue uses these keys.
//
// Page copy does not belong here. A page keeps its own copy.

export const en = {
  "nav.docs": "Docs",
  "nav.languages": "Languages",
  "nav.useCases": "Use cases",
  "nav.compare": "Compare",
  "nav.pricing": "Pricing",

  "header.github": "Lector on GitHub",
  "header.discord": "Lector on Discord",
  "header.login": "Log in",
  "header.signup": "Try Cloud for $1",
  "header.openMenu": "Open menu",
  "header.closeMenu": "Close menu",

  "footer.tagline":
    "A self-hosted reader for learning languages through the things you actually want to read.",
  "footer.explore": "Explore",
  "footer.docs": "Docs",
  "footer.languages": "Languages",
  "footer.pricing": "Pricing",
  "footer.comparisons": "Comparisons",
  "footer.roadmap": "Roadmap",
  "footer.useCases": "Use cases",
  "footer.offline": "Offline and remote",
  "footer.heritage": "Heritage speakers",
  "footer.anki": "Anki users",
  "footer.greekHebrew": "Greek and Hebrew",
  "footer.learn": "Learn",
  "footer.learnByReading": "Learn by reading",
  "footer.methodology": "Methodology",
  "footer.blog": "Blog",
  "footer.referenceData": "Reference data",
  "footer.modelEval": "Model eval",
  "footer.community": "Community",
  "footer.contact": "Contact",
  "footer.support": "Support",
  "footer.funding": "Funding",
  "footer.terms": "Terms",
  "footer.privacy": "Privacy",
  "footer.refunds": "Refunds",
  "footer.complaints": "Complaints",
  "footer.latin": "Latin for “reader”",
  // The space between a phrase and the link that follows it, and the full stop
  // after such a link. Chinese and Japanese use no space and a different stop.
  "punct.space": " ",
  "punct.fullStop": ".",
  "footer.builtBy": "Built by",

  "theme.toggle": "Toggle dark mode",

  "locale.switch": "Language",
  "fallback.notice": "This page is not available in this language. You see the English page.",

  // The layout of a `learn` article.
  "learn.breadcrumb": "learn",
  "learn.breadcrumbName": "Learn",
  "learn.faqHeading": "Frequently asked",
  "learn.keepReading": "Keep reading",

  // The language interest form. `{count}` and `{language}` are arguments.
  "notify.heading": "Which language do you want next?",
  "notify.blurb":
    "Choose a language and we will email you once, on the day it is ready. No newsletter.",
  "notify.buildOrder": "Your build order comes from this list. Want to talk it over? Join the",
  "notify.language": "Language",
  "notify.another": "Another language",
  "notify.which": "Which language?",
  "notify.email": "Email",
  "notify.emailPlaceholder": "you@example.com",
  "notify.note": "What do you want to read?",
  "notify.optional": "(optional)",
  "notify.notePlaceholder": "News sites, and novels at about B1 level.",
  "notify.submit": "Notify me",
  "notify.keep": "We keep your address for this one announcement. Read the",
  "notify.privacyPolicy": "privacy policy",
  "notify.noscriptBefore": "This form needs JavaScript. Ask for a language in the",
  "notify.noscriptAfter": " instead.",
  "notify.waiting": "{count} waiting",
  "notify.needEmail": "Enter your email address.",
  "notify.needLanguage": "Tell us which language you want.",
  "notify.wait": "Please wait…",
  "notify.error": "An error occurred. Try again.",
  "notify.thatLanguage": "that language",
  "notify.thanks": "Thank you. We will email you when {language} is ready.",
  "notify.alsoOne": "{count} person wants it too.",
  "notify.alsoMany": "{count} people want it too.",

  // The image zoom.
  "zoom.dialog": "Zoomed image",
  "zoom.close": "Close",
  "zoom.hint": "click to zoom",
} as const;

export type MessageKey = keyof typeof en;
