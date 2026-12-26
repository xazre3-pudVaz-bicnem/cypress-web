import type { Source } from "@/lib/data/katsushikaPrograms";

/** Googleマップ（ビジネスプロフィール）のページで、公式のヘルプを読み直した日。中身を確かめ直したら新しくする */
export const MEO_CHECKED_AT = "2026-12-27";

/** 出典の下に添える一言 */
export const MEO_NOTE = "Googleの画面ときまりは、予告なく変わることがあります。画面が違うときは、それぞれのヘルプの最新の説明を優先してください。";

const help = (id: string, name: string): Source => ({
  label: `${name}｜Google ビジネス プロフィール ヘルプ`,
  href: `https://support.google.com/business/answer/${id}?hl=ja`,
});

/** Googleの公式ヘルプ（どのページでも同じものを使う） */
export const H = {
  rank: help("7091", "Googleのローカル検索結果のランキングを改善するヒント"),
  show: help("145585", "ビジネス情報がGoogleに表示されるようにする"),
  info: help("3038177", "Googleに掲載するビジネス情報のガイドライン"),
  eligible: help("13763036", "ビジネスの適格性とオーナー権限に関するガイドライン"),
  add: help("2911778", "Googleビジネスプロフィールを追加またはオーナー確認する"),
  verify: help("7107242", "Googleでビジネスのオーナー確認を行う"),
  video: help("14271705", "動画の録画でビジネスのオーナー確認を行う"),
  edit: help("3039617", "ビジネスプロフィールを編集する"),
  reflect: help("3038311", "ビジネスプロフィールの編集内容の反映"),
  category: help("7249669", "業種を管理する"),
  service: help("9455399", "ビジネスプロフィールに表示されるサービスを管理する"),
  attr: help("9049526", "ビジネスの属性を管理する"),
  link: help("6218037", "ローカルビジネスリンクを管理する"),
  address: help("2853879", "ビジネス拠点の住所を管理する"),
  area: help("9157481", "サービス提供地域を管理する"),
  hours: help("6303076", "特別営業時間を設定する方法"),
  closed: help("15300196", "ビジネスに閉業マークを付ける"),
  photos: help("6103862", "ビジネスプロフィールの写真と動画を管理する"),
  shopPhotos: help("6123536", "ビジネス固有の写真に関するヒント"),
  posts: help("7342169", "ビジネスプロフィールの投稿を作成、管理する"),
  postPolicy: help("7213077", "写真、動画、投稿に関するコンテンツポリシー"),
  reply: help("3474050", "ユーザーからのクチコミを管理する"),
  tips: help("3474122", "クチコミを増やすためのヒント"),
  qr: help("16816815", "GoogleリンクまたはQRコードを作成してクチコミをリクエストする"),
  report: help("4596773", "不適切なクチコミを報告する"),
  missing: help("10313341", "クチコミが表示されない場合、表示が遅れる場合について"),
  score: help("4801187", "クチコミスコアを理解する"),
  extort: help("16404809", "否定的なクチコミによる恐喝詐欺を報告する"),
  restrict: help("14114287", "ポリシー違反によるビジネスプロフィールの制限"),
  suspend: help("4569145", "停止または無効化されたプロフィールを修正する"),
  dup: help("12756178", "重複するプロフィールと所有権に関する問題を解決する"),
  request: help("4566671", "ビジネスプロフィールのオーナー権限をリクエストする"),
  admin: help("3403100", "ビジネスプロフィールのオーナーと管理者を管理する"),
  change: help("3480441", "ビジネスプロフィールに対するGoogleによる変更を管理する"),
  perf: help("9918094", "ビジネスプロフィールのパフォーマンスとインサイトを確認する"),
  source: help("2721884", "Googleがビジネスプロフィールの情報を入手する方法と、その用途"),
  gemini: help("17142585", "GoogleビジネスプロフィールをGeminiウェブアプリで管理する"),
  thirdPolicy: help("7353941", "ビジネスプロフィールのサードパーティポリシー"),
  thirdTips: help("7163406", "サードパーティと連携してビジネスプロフィールを管理するためのヒント"),
  prohibited: { label: "禁止または制限されているコンテンツ｜Google マップ ヘルプ", href: "https://support.google.com/contributionpolicy/answer/7400114?hl=ja" },
  spam: { label: "Google ウェブ検索のスパムに関するポリシー｜Google 検索セントラル", href: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja" },
} satisfies Record<string, Source>;
