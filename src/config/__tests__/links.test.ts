// src/config/__tests__/links.test.ts
// 実行には vitest が必要: `npm i -D vitest` 後 `npx vitest run`
// （追加インストールを避けたい場合は `node scripts/verify-links.mjs` を使用）

import { describe, it, expect } from "vitest";
import { siteLinks } from "../links";
import { linkMap } from "../linkMap";
import { clickAreas } from "../clickAreas";

const CONSULT = "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=tQBGku";
const PAINT = "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=IicQiW";
const IG = "https://www.instagram.com/papamamacars/";
const FB = "https://www.facebook.com/papamamacars?locale=ja_JP";
const LINE = "https://line.me/R/ti/p/@189cehbk";

describe("URL定義", () => {
  it("相談予約URL", () => {
    expect(siteLinks.reservation.consultation).toBe(CONSULT);
  });
  it("塗装体験予約URL", () => {
    expect(siteLinks.reservation.paintExperience).toBe(PAINT);
  });
  it("SNS URL", () => {
    expect(siteLinks.social.instagram).toBe(IG);
    expect(siteLinks.social.facebook).toBe(FB);
    expect(siteLinks.social.line).toBe(LINE);
  });
});

describe("クリック領域 → 解決URL", () => {
  const expected: Record<string, string> = {
    "hero-consultation": CONSULT,
    "hero-paint": PAINT,
    "paint-line": PAINT, // 塗装体験予約。公式LINEではない
    "flow-consultation": CONSULT,
    "flow-paint": PAINT,
    instagram: IG,
    facebook: FB,
    line: LINE, // 公式LINE
  };

  it("8件すべて存在し過不足が無い", () => {
    const ids = clickAreas.map((a) => a.id).sort();
    expect(ids).toEqual(Object.keys(expected).sort());
  });

  for (const area of clickAreas) {
    it(`${area.id} が正しいURLへ解決する`, () => {
      expect(linkMap[area.linkKey]).toBe(expected[area.id]);
    });
  }

  it("LINE予約(paint-line)は塗装体験URL、公式LINE(line)とは別である", () => {
    const paintLine = clickAreas.find((a) => a.id === "paint-line")!;
    const footerLine = clickAreas.find((a) => a.id === "line")!;
    expect(linkMap[paintLine.linkKey]).toBe(PAINT);
    expect(linkMap[footerLine.linkKey]).toBe(LINE);
    expect(linkMap[paintLine.linkKey]).not.toBe(linkMap[footerLine.linkKey]);
  });

  it("座標はすべて0〜100%の範囲に収まる", () => {
    for (const a of clickAreas) {
      expect(a.left).toBeGreaterThanOrEqual(0);
      expect(a.top).toBeGreaterThanOrEqual(0);
      expect(a.left + a.width).toBeLessThanOrEqual(100);
      expect(a.top + a.height).toBeLessThanOrEqual(100);
    }
  });
});
