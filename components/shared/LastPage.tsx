"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { LAST_PAGE_KEY } from "@/lib/contact";

/**
 * お問い合わせの前に見ていたページを、このタブの中だけに覚えておく。
 * フォームを開いたときに、相談の種別をはじめから選んでおき、受け取る側にも「どのページを見て相談したか」を伝えるため。
 */
export default function LastPage() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/contact") || pathname.startsWith("/admin")) return;
    try {
      sessionStorage.setItem(LAST_PAGE_KEY, pathname);
    } catch {
      // 保存できない設定のブラウザでは、何もしない
    }
  }, [pathname]);
  return null;
}
