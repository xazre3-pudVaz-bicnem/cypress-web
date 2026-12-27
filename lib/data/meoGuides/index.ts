import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { meoHub } from "./hub";
import { profileGuide, categoryGuide, napGuide } from "./profile";
import { rankingGuide, notShowingGuide } from "./ranking";
import { localKeywordGuide, photoGuide, postGuide } from "./content";
import { reviewReplyGuide, reviewRequestGuide } from "./reviews";
import { chooseAgencyGuide, storeGuide } from "./store";
import { auditGuide } from "./audit";
import { meoVsSeoGuide } from "./vsSeo";
import { meoServiceGuide } from "./service";

/**
 * Googleマップ（MEO）のページ。サイトマップ・一覧・自動投稿の「検索語の受け持ち」は、ここから作る。
 * 業種ごとの3ページ（/meo/○○-meo）は lib/data/industryGuides の MEO_GUIDES。
 * 足すときは、先に keywords が、ほかのページと同じ検索語を取り合っていないかを確かめる。
 */
export const MEO_TOPIC_GUIDES: BusinessGuide[] = [
  profileGuide,
  rankingGuide,
  notShowingGuide,
  categoryGuide,
  napGuide,
  localKeywordGuide,
  photoGuide,
  postGuide,
  reviewRequestGuide,
  reviewReplyGuide,
  auditGuide,
  meoVsSeoGuide,
  storeGuide,
  chooseAgencyGuide,
];

/** 上のページに、いちばん上の /meo と、頼む人のための /services/meo を足したもの */
export const ALL_MEO_GUIDES: BusinessGuide[] = [meoHub, meoServiceGuide, ...MEO_TOPIC_GUIDES];
