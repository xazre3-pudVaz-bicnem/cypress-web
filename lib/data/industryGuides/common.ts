import type { Source } from "@/lib/data/katsushikaPrograms";

/** 業種ごとの手引きで、公式のページを確かめた日。中身を読み直したら新しくする */
export const INDUSTRY_CHECKED_AT = "2026-12-27";

/** 法令（e-Gov 法令検索）のページ */
export const law = (id: string, name: string): Source => ({ label: `${name}｜e-Gov法令検索`, href: `https://laws.e-gov.go.jp/law/${id}` });

/** Googleマップ（ビジネスプロフィール）の公式のきまり。どの業種のページでも同じものを使う */
export const G = {
  info: { label: "Googleに掲載するビジネス情報のガイドライン｜Google ビジネス プロフィール ヘルプ", href: "https://support.google.com/business/answer/3038177?hl=ja" },
  prohibited: { label: "禁止または制限されているコンテンツ｜Google マップ ヘルプ", href: "https://support.google.com/contributionpolicy/answer/7400114?hl=ja" },
  reviews: { label: "クチコミを増やすためのヒント｜Google ビジネス プロフィール ヘルプ", href: "https://support.google.com/business/answer/3474122?hl=ja" },
  rank: { label: "Googleのローカル検索結果のランキングを改善するヒント｜Google ビジネス プロフィール ヘルプ", href: "https://support.google.com/business/answer/7091?hl=ja" },
  area: { label: "サービス提供地域を管理する｜Google ビジネス プロフィール ヘルプ", href: "https://support.google.com/business/answer/9157481?hl=ja" },
} satisfies Record<string, Source>;
