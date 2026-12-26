import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { adachiGuide } from "./adachi";
import { arakawaGuide } from "./arakawa";
import { chibaGuide } from "./chiba";
import { edogawaGuide } from "./edogawa";
import { areaHubGuide } from "./hub";
import { katsushikaGuide } from "./katsushika";
import { katsushikaWebGuide } from "./katsushikaWeb";
import { kitaGuide } from "./kita";
import { kotoGuide } from "./koto";
import { saitamaGuide } from "./saitama";
import { sumidaGuide } from "./sumida";
import { taitoGuide } from "./taito";
import { tokyoGuide } from "./tokyo";
import { toshimaGuide } from "./toshima";

/** 地域のページの手引きの全部。毎日の記事の題材が、ここの検索語（keywords）と重ならないようにするためにも使う */
export const areaGuides = (today: string): BusinessGuide[] => [
  areaHubGuide,
  katsushikaGuide(today),
  katsushikaWebGuide,
  tokyoGuide(today),
  adachiGuide,
  edogawaGuide,
  arakawaGuide,
  kotoGuide,
  sumidaGuide,
  taitoGuide,
  toshimaGuide,
  kitaGuide,
  chibaGuide,
  saitamaGuide,
];
