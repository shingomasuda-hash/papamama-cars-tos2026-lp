// src/components/DesignSection.tsx
// PDFから書き出した1セクション画像と、その上に重なる透明クリック領域をまとめて描画する。

import { ClickArea } from "./ClickArea";
import { areasForSection } from "@/config/clickAreas";
import type { DesignSectionMeta } from "@/config/designSections";

type Props = {
  meta: DesignSectionMeta;
  eager?: boolean;
};

export function DesignSection({ meta, eager = false }: Props) {
  const areas = areasForSection(meta.id);

  return (
    <section id={meta.id} className="design-section">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={meta.src}
        alt=""
        width={meta.width}
        height={meta.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding={eager ? "auto" : "async"}
        draggable={false}
      />

      {areas.map((area) => (
        <ClickArea key={area.id} area={area} />
      ))}
    </section>
  );
}
