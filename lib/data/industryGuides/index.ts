import type { BusinessGuide } from "./types";
import { osteopathic } from "./osteopathic";
import { clinic, clinicMeo } from "./clinic";
import { restaurant, restaurantMeo } from "./food";
import { beauty, beautyMeo, nailSalon } from "./beauty";
import { construction, realEstate, renovation } from "./housing";
import { cleaning, plumbing } from "./homeService";
import { localStore, petShop, professional, school } from "./people";

/** /industries の一覧に出す順番。hint は、一覧で業種を探すときの手がかり */
export const INDUSTRY_GUIDES: { guide: BusinessGuide; group: string; hint: string }[] = [
  { guide: restaurant, group: "お店", hint: "レストラン・カフェ・居酒屋・テイクアウト" },
  { guide: localStore, group: "お店", hint: "花屋・雑貨・食料品・写真館・宿・運送" },
  { guide: petShop, group: "お店", hint: "トリミング・ペットホテル・シッター・販売" },
  { guide: beauty, group: "美容と体", hint: "美容室・理容室・着付け" },
  { guide: nailSalon, group: "美容と体", hint: "ネイル・まつげ・エステ・自宅サロン" },
  { guide: osteopathic, group: "美容と体", hint: "整骨院・接骨院・鍼灸院・整体・リラクゼーション" },
  { guide: clinic, group: "医療・教室・専門職", hint: "内科・皮膚科・小児科・歯科・美容医療" },
  { guide: school, group: "医療・教室・専門職", hint: "学習塾・英会話・ピアノ・プログラミング" },
  { guide: professional, group: "医療・教室・専門職", hint: "弁護士・税理士・行政書士・社労士・コンサルタント" },
  { guide: construction, group: "住まいと工事", hint: "工務店・外構・防水・解体・内装" },
  { guide: renovation, group: "住まいと工事", hint: "リフォーム・リノベーション・外壁塗装" },
  { guide: plumbing, group: "住まいと工事", hint: "水道・給湯器・空調・電気" },
  { guide: cleaning, group: "住まいと工事", hint: "ハウスクリーニング・オフィス清掃・不用品" },
  { guide: realEstate, group: "住まいと工事", hint: "売買・賃貸・管理・買取" },
];

/** 業種ごとの Googleマップ（MEO）のページ（/meo/○○-meo）。広告のきまりが特に細かい業種だけ、分けてある */
export const MEO_GUIDES: BusinessGuide[] = [restaurantMeo, beautyMeo, clinicMeo];
