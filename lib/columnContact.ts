import { topicFromPath, type InquiryTypeValue } from "@/lib/contact";
import type { ColumnCategoryDef } from "@/lib/data/columnCategories";

/** 分類よりも、記事の題材のほうがはっきり決まるもの（取次・採用・創業のコラム） */
const BY_SLUG: readonly [RegExp, InquiryTypeValue][] = [
  [/sales-partner|sales-agent|partner-model/, "partner"],
  [/agent/, "agent"],
  [/career|sales-job/, "recruit"],
  [/startup/, "startup"],
];

/** コラムの末尾のお問い合わせで、はじめから選んでおく種別 */
export function columnContactType(slug: string, category: ColumnCategoryDef): InquiryTypeValue {
  return BY_SLUG.find(([re]) => re.test(slug))?.[1] ?? (category.contact === "general" ? (topicFromPath(`/column/${slug}`) ?? "general") : category.contact);
}
