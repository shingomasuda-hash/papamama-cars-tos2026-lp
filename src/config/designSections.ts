// src/config/designSections.ts
// PDFを高解像度(3x / 216DPI)でレンダリングし、セクション境界(横方向に均一な行)で
// 継ぎ目なく分割した画像のメタ情報。width/heightは実出力px。

export type DesignSectionMeta = {
  id: string;
  src: string;
  width: number;
  height: number;
};

export const designSections: DesignSectionMeta[] = [
  {
    id: "section-01-hero",
    src: "/design/section-01-hero.webp",
    width: 1206,
    height: 3329,
  },
  {
    id: "section-02-what-we-can",
    src: "/design/section-02-what-we-can.webp",
    width: 1206,
    height: 3117,
  },
  {
    id: "section-03-merit",
    src: "/design/section-03-merit.webp",
    width: 1206,
    height: 3284,
  },
  {
    id: "section-04-event-about",
    src: "/design/section-04-event-about.webp",
    width: 1206,
    height: 2940,
  },
  {
    id: "section-05-venue-paintintro",
    src: "/design/section-05-venue-paintintro.webp",
    width: 1206,
    height: 3523,
  },
  {
    id: "section-06-paint-experience",
    src: "/design/section-06-paint-experience.webp",
    width: 1206,
    height: 2431,
  },
  {
    id: "section-07-booth",
    src: "/design/section-07-booth.webp",
    width: 1206,
    height: 2703,
  },
  {
    id: "section-08-exterior",
    src: "/design/section-08-exterior.webp",
    width: 1206,
    height: 2536,
  },
  {
    id: "section-09-flow",
    src: "/design/section-09-flow.webp",
    width: 1206,
    height: 2771,
  },
  {
    id: "section-10-faq",
    src: "/design/section-10-faq.webp",
    width: 1206,
    height: 1965,
  },
  {
    id: "section-11-footer-social-shop",
    src: "/design/section-11-footer-social-shop.webp",
    width: 1206,
    height: 1986,
  },
] as const;
