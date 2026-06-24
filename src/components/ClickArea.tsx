// src/components/ClickArea.tsx
// PDF画像上のCTA/SNSアイコンに重ねる透明な<a>。
// 位置・サイズは所属セクション画像に対する%で指定する。

import { linkMap, linkTypeOf, type LinkKey } from "@/config/linkMap";
import type { ClickArea as ClickAreaType } from "@/config/clickAreas";

type Props = {
  area: ClickAreaType;
};

export function ClickArea({ area }: Props) {
  const href = linkMap[area.linkKey as LinkKey];
  const linkType = linkTypeOf(area.linkKey as LinkKey);

  return (
    <a
      id={area.id}
      href={href}
      aria-label={area.ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
      className="click-area"
      data-link-type={linkType}
      data-link-key={area.linkKey}
      data-area-id={area.id}
      style={{
        left: `${area.left}%`,
        top: `${area.top}%`,
        width: `${area.width}%`,
        height: `${area.height}%`,
      }}
    >
      <span className="click-area__debug" aria-hidden="true">
        {area.id}
      </span>
    </a>
  );
}
