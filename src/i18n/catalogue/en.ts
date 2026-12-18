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
  "footer.builtBy": "Built by",

  "theme.toggle": "Toggle dark mode",

  "locale.switch": "Language",
  "fallback.notice": "This page is not available in this language. You see the English page.",
} as const;

export type MessageKey = keyof typeof en;
