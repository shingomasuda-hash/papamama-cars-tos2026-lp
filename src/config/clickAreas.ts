// src/config/clickAreas.ts
// 透明クリック領域の座標。left/top/width/height は
// 「所属セクション画像」に対するパーセント(%)。固定pxは使わない。
// 座標はPDFを3xレンダリングした画像から実測したボタン背景全体・アイコン全体に基づく。

import type { LinkKey } from "./linkMap";

export type ClickArea = {
  id: string;
  label: string;
  ariaLabel: string;
  linkKey: LinkKey;
  /** 所属セクション画像のid */
  sectionId: string;
  /** セクション画像に対する % */
  left: number;
  top: number;
  width: number;
  height: number;
};

export const clickAreas: ClickArea[] = [
  {
    id: "hero-consultation",
    label: "相談予約はこちら",
    ariaLabel: "LINEで相談予約をする",
    linkKey: "consultation",
    sectionId: "section-01-hero",
    left: 10.448,
    top: 86.512,
    width: 79.022,
    height: 4.926,
  },
  {
    id: "hero-paint",
    label: "塗装体験はこちら",
    ariaLabel: "LINEで塗装体験を予約する",
    linkKey: "paintExperience",
    sectionId: "section-01-hero",
    left: 10.448,
    top: 92.1,
    width: 79.022,
    height: 4.926,
  },
  {
    id: "paint-line",
    label: "LINE予約はこちら",
    ariaLabel: "LINEで塗装体験を予約する",
    linkKey: "paintExperience",
    sectionId: "section-06-paint-experience",
    left: 16.169,
    top: 66.927,
    width: 67.828,
    height: 7.61,
  },
  {
    id: "flow-consultation",
    label: "相談予約はこちら",
    ariaLabel: "LINEで相談予約をする",
    linkKey: "consultation",
    sectionId: "section-09-flow",
    left: 10.448,
    top: 59.726,
    width: 79.022,
    height: 5.918,
  },
  {
    id: "flow-paint",
    label: "塗装体験はこちら",
    ariaLabel: "LINEで塗装体験を予約する",
    linkKey: "paintExperience",
    sectionId: "section-09-flow",
    left: 10.448,
    top: 66.438,
    width: 79.022,
    height: 5.918,
  },
  {
    id: "instagram",
    label: "Instagram",
    ariaLabel: "PAPAMAMA CARSのInstagramを見る",
    linkKey: "instagram",
    sectionId: "section-11-footer-social-shop",
    left: 4.975,
    top: 32.276,
    width: 8.706,
    height: 7.049,
  },
  {
    id: "facebook",
    label: "Facebook",
    ariaLabel: "PAPAMAMA CARSのFacebookを見る",
    linkKey: "facebook",
    sectionId: "section-11-footer-social-shop",
    left: 13.93,
    top: 32.276,
    width: 8.458,
    height: 7.049,
  },
  {
    id: "line",
    label: "LINE",
    ariaLabel: "PAPAMAMA CARSの公式LINEを開く",
    linkKey: "line",
    sectionId: "section-11-footer-social-shop",
    left: 22.637,
    top: 32.276,
    width: 8.706,
    height: 7.049,
  },
] as const;

export function areasForSection(sectionId: string): ClickArea[] {
  return clickAreas.filter((a) => a.sectionId === sectionId);
}
