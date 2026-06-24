// src/config/linkMap.ts
// linkKey から実際のURLを解決する。
// CTAとSNSでURL定義場所が分かれていても、クリック領域側からここ経由で参照する。

import { siteLinks } from "./links";

export type LinkKey =
  | "consultation"
  | "paintExperience"
  | "instagram"
  | "facebook"
  | "line";

export const linkMap: Record<LinkKey, string> = {
  consultation: siteLinks.reservation.consultation,
  paintExperience: siteLinks.reservation.paintExperience,
  instagram: siteLinks.social.instagram,
  facebook: siteLinks.social.facebook,
  line: siteLinks.social.line,
} as const;

// デバッグ表示の色分け用にリンク種別を返す
export type LinkType = "consultation" | "paintExperience" | "social";

export function linkTypeOf(key: LinkKey): LinkType {
  if (key === "consultation") return "consultation";
  if (key === "paintExperience") return "paintExperience";
  return "social";
}
