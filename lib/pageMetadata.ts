import type { Metadata } from "next";

const SITE_URL = "https://www.cypress-all.co.jp";

/** 案内ページの metadata（title・description・OG・canonical を1か所の値から作る） */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  image,
}: {
  path: string;
  /** 検索結果に出る題名。会社名は、ここで後ろに付ける */
  title: string;
  description: string;
  keywords: string[];
  /** public/images/v2/og/ の画像の名前（拡張子なし） */
  image: string;
}): Metadata {
  const full = `${title}｜株式会社サイプレス`;
  const url = `${SITE_URL}${path}`;
  return {
    title: full,
    description,
    keywords,
    openGraph: { title: full, description, url, images: [{ url: `/images/v2/og/${image}.jpg`, width: 1200, height: 630 }], locale: "ja_JP", type: "website" },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: url },
  };
}
