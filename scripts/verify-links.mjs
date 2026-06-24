// scripts/verify-links.mjs
// 依存パッケージ不要。`node scripts/verify-links.mjs` で実行できる。
// ビルド済み or standalone の出力に頼らず、ソースの真実(URL定義)を直接検証する。

// links.ts と同じURL定義（このスクリプトは追加インストール無しで動かすため、値を二重持ちして突き合わせる）
const EXPECTED = {
  consultation: "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=tQBGku",
  paintExperience: "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=IicQiW",
  instagram: "https://www.instagram.com/papamamacars/",
  facebook: "https://www.facebook.com/papamamacars?locale=ja_JP",
  line: "https://line.me/R/ti/p/@189cehbk",
};

// 各クリック領域IDが向くべきlinkKey
const AREA_TO_KEY = {
  "hero-consultation": "consultation",
  "hero-paint": "paintExperience",
  "paint-line": "paintExperience", // 塗装体験予約用。公式LINEではない点に注意
  "flow-consultation": "consultation",
  "flow-paint": "paintExperience",
  instagram: "instagram",
  facebook: "facebook",
  line: "line", // フッターのアイコンは公式LINE
};

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function read(p) {
  return readFileSync(join(root, p), "utf8");
}

let failures = [];

// 1) links.ts のURL値が EXPECTED と一致するか
const linksSrc = read("src/config/links.ts");
for (const [key, url] of Object.entries(EXPECTED)) {
  if (!linksSrc.includes(url)) {
    failures.push(`links.ts に ${key} のURLが見つからない: ${url}`);
  }
}

// 2) clickAreas.ts の各IDが正しいlinkKeyを指しているか（ブロック単位で検査）
const areasSrc = read("src/config/clickAreas.ts");
const blocks = areasSrc.split(/\{\s*\n/).filter((b) => b.includes('id:'));
for (const [id, key] of Object.entries(AREA_TO_KEY)) {
  const block = blocks.find((b) => b.includes(`id: "${id}"`));
  if (!block) {
    failures.push(`clickAreas.ts に ${id} が無い`);
    continue;
  }
  const m = block.match(/linkKey:\s*"([^"]+)"/);
  if (!m || m[1] !== key) {
    failures.push(`${id}: linkKey が ${m ? m[1] : "なし"} (期待値 ${key})`);
  }
}

// 3) IDの過不足が無いか
const idsInFile = [...areasSrc.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
const expectedIds = Object.keys(AREA_TO_KEY);
const extra = idsInFile.filter((i) => !expectedIds.includes(i));
const missing = expectedIds.filter((i) => !idsInFile.includes(i));
if (extra.length) failures.push(`余分なクリック領域ID: ${extra.join(", ")}`);
if (missing.length) failures.push(`不足しているクリック領域ID: ${missing.join(", ")}`);

if (failures.length) {
  console.error("LINK VERIFY: FAILED");
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
} else {
  console.log("LINK VERIFY: PASSED ✓");
  console.log(`  - URL定義 5件すべて一致`);
  console.log(`  - クリック領域 ${expectedIds.length} 件すべて正しいlinkKeyを指す`);
  console.log(`  - 余分/不足のID なし`);
}
