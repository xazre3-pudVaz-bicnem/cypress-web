import { WEBSITE_PROGRAMS_CHECKED_AT } from "@/lib/data/websitePrograms";

/** 区・市の公式のページを開いて確かめた日 */
export const AREA_CHECKED_AT = WEBSITE_PROGRAMS_CHECKED_AT;

/** 出典の下に添える一言 */
export const AREA_NOTE = "金額・期限・条件は、年度の途中でも変わります。予算がなくなると、期限の前でも終わります。申し込む前に、最新の案内をご覧ください。";

/** 補助のページの末尾の案内（どの区でも同じ） */
export const SUBSIDY_CTA = {
  href: "/contact?type=homepage",
  label: "見積もりを頼む（無料）",
  note: "補助を受けられるかどうかと金額は、区や市の審査で決まります。",
} as const;

export const TOKYO_LINK = { href: "/area/tokyo", label: "東京23区のホームページ補助金", desc: "区を選ぶと、使える補助と目安の額が出ます" } as const;
export const CASES_LINK = { href: "/cases", label: "ホームページ制作の事例", desc: "自社で運営するサイトと、お客様のサイト" } as const;
export const WEB_LINK = { href: "/web-design", label: "ホームページ制作", desc: "作る前に決めることと、進め方" } as const;
export const MEO_LINK = { href: "/meo", label: "MEO対策とは", desc: "Googleマップで見つけてもらう始め方" } as const;
export const STARTUP_LINK = { href: "/area/katsushika/startup-web-marketing", label: "開業するときの集客の準備", desc: "いつ・何を・どの順番で" } as const;
