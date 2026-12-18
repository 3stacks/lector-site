// The Japanese catalogue of the shared chrome.
//
// MACHINE TRANSLATED. No native speaker reviewed this text.
//
// A key that is absent here shows the English string. `header.signup` names
// a price. Keep its figure the same as the figure in the English catalogue.
//
// Some strings come before a link that the component adds. The component adds
// a space and then the link. `notify.buildOrder`, `notify.keep` and
// `notify.noscriptBefore` are such strings, so each one ends at the place of
// the link.

import type { MessageKey } from "./en";

export const ja: Partial<Record<MessageKey, string>> = {
  "nav.docs": "ドキュメント",
  "nav.languages": "対応言語",
  "nav.useCases": "活用例",
  "nav.compare": "比較",
  "nav.pricing": "料金",

  "header.github": "GitHub の Lector",
  "header.discord": "Discord の Lector",
  "header.login": "ログイン",
  "header.signup": "Cloud を $1 で試す",
  "header.openMenu": "メニューを開く",
  "header.closeMenu": "メニューを閉じる",

  "footer.tagline":
    "本当に読みたいものを読んで言語を学ぶための、セルフホスト型のリーダーです。",
  "footer.explore": "探す",
  "footer.docs": "ドキュメント",
  "footer.languages": "対応言語",
  "footer.pricing": "料金",
  "footer.comparisons": "他サービスとの比較",
  "footer.roadmap": "ロードマップ",
  "footer.useCases": "活用例",
  "footer.offline": "オフラインと遠隔地",
  "footer.heritage": "継承語話者",
  "footer.anki": "Anki ユーザー",
  "footer.greekHebrew": "ギリシャ語とヘブライ語",
  "footer.learn": "学ぶ",
  "footer.learnByReading": "読んで学ぶ",
  "footer.methodology": "学習法",
  "footer.blog": "ブログ",
  "footer.referenceData": "参考データ",
  "footer.modelEval": "モデル評価",
  "footer.community": "コミュニティ",
  "footer.contact": "お問い合わせ",
  "footer.support": "サポート",
  "footer.funding": "資金について",
  "footer.terms": "利用規約",
  "footer.privacy": "プライバシー",
  "footer.refunds": "返金",
  "footer.complaints": "苦情",
  "footer.latin": "ラテン語で「読む人」",
  "punct.space": "",
  "punct.fullStop": "。",
  "footer.builtBy": "開発者：",

  "theme.toggle": "ダークモードを切り替える",

  "locale.switch": "言語",
  "fallback.notice": "このページは日本語ではまだ利用できません。英語のページを表示しています。",

  // The layout of a `learn` article.
  "learn.breadcrumb": "学ぶ",
  "learn.breadcrumbName": "学ぶ",
  "learn.faqHeading": "よくある質問",
  "learn.keepReading": "続けて読む",

  // The language interest form. `{count}` and `{language}` are arguments.
  "notify.heading": "次に対応してほしい言語はどれですか？",
  "notify.blurb":
    "言語を選んでください。準備ができた日に、一度だけメールでお知らせします。ニュースレターは送りません。",
  "notify.buildOrder":
    "開発する順番はこのリストで決まります。相談したい方は、こちらにご参加ください：",
  "notify.language": "言語",
  "notify.another": "ほかの言語",
  "notify.which": "どの言語ですか？",
  "notify.email": "メールアドレス",
  "notify.emailPlaceholder": "you@example.com",
  "notify.note": "何を読みたいですか？",
  "notify.optional": "(任意)",
  "notify.notePlaceholder": "ニュースサイトと、B1 レベルくらいの小説。",
  "notify.submit": "知らせてほしい",
  "notify.keep": "メールアドレスは、このお知らせ一回のためだけに保管します。詳しくはこちら：",
  "notify.privacyPolicy": "プライバシーポリシー",
  "notify.noscriptBefore": "このフォームには JavaScript が必要です。代わりに",
  "notify.noscriptAfter": " で言語をリクエストしてください。",
  "notify.waiting": "{count} 人が待っています",
  "notify.needEmail": "メールアドレスを入力してください。",
  "notify.needLanguage": "希望する言語を教えてください。",
  "notify.wait": "お待ちください…",
  "notify.error": "エラーが発生しました。もう一度お試しください。",
  "notify.thatLanguage": "その言語",
  "notify.thanks": "ありがとうございます。{language}の準備ができたら、メールでお知らせします。",
  "notify.alsoOne": "ほかに {count} 人が希望しています。",
  "notify.alsoMany": "ほかに {count} 人が希望しています。",

  // The image zoom.
  "zoom.dialog": "拡大画像",
  "zoom.close": "閉じる",
  "zoom.hint": "クリックで拡大",
};
