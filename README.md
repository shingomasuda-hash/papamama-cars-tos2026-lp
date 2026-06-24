# PAPAMAMA CARS — TOKYO OUTDOOR SHOW 2026 LP

FigmaのPDFデザイン（`Frame 9.pdf`）を **画像ベースで見た目そのまま** Web化したスマホ向け縦長LPです。
PDFをHTML/CSSで作り直さず、高解像度WebP画像として表示し、CTA・SNSアイコンへ透明リンクを重ねています。

## 構成

- **Next.js (App Router) + TypeScript** プロジェクト一式（`src/`, `public/design/`）
- **standalone/** … ビルド不要の単体HTML版（ダブルクリックで即確認可能）

PDFは 3x（216 DPI）でレンダリングし、横方向に均一な行（継ぎ目が出ない位置）で11枚のWebPへ分割しています。
クリック領域の座標は、各セクション画像に対するパーセント(%)で管理しています。

## 起動方法（Next.js）

```bash
# インストール
npm install

# 開発サーバ
npm run dev
# → http://localhost:3000/

# 本番ビルド
npm run build
npm run start

# Lint / 型チェック
npm run lint
```

### 確認用URL

- 通常表示: `http://localhost:3000/`
- リンク領域デバッグ表示: `http://localhost:3000/?debugLinks=true`
  （CTA=オレンジ/水色、SNS=青の枠で可視化。通常時は完全透明）

## ビルド不要で確認する（standalone）

```
standalone/index.html をブラウザで開くだけ
standalone/index.html?debugLinks=true でデバッグ表示
```

## リンクの自動検証

```bash
# 追加インストール不要
npm run verify        # node scripts/verify-links.mjs

# vitest（npm install 後）
npm run test
```

## URL・座標の管理場所

| 役割 | ファイル |
| --- | --- |
| URL一元管理 | `src/config/links.ts` |
| linkKey→URL解決 | `src/config/linkMap.ts` |
| クリック領域座標(%) | `src/config/clickAreas.ts` |
| セクション画像メタ | `src/config/designSections.ts` |

URLはコンポーネントへ直接書かず、必ず `links.ts` 経由で参照しています。

## リンク一覧

| ID | 内容 | URL |
| --- | --- | --- |
| hero-consultation | FV 相談予約はこちら | `…uLand=tQBGku`（相談予約） |
| hero-paint | FV 塗装体験はこちら | `…uLand=IicQiW`（塗装体験予約） |
| paint-line | 塗装体験セクション LINE予約はこちら | `…uLand=IicQiW`（塗装体験予約） |
| flow-consultation | FLOW 相談予約はこちら | `…uLand=tQBGku`（相談予約） |
| flow-paint | FLOW 塗装体験はこちら | `…uLand=IicQiW`（塗装体験予約） |
| instagram | フッター Instagramアイコン | instagram.com/papamamacars |
| facebook | フッター Facebookアイコン | facebook.com/papamamacars |
| line | フッター LINEアイコン（公式LINE） | line.me/R/ti/p/@189cehbk |

> 「LINE予約はこちら」は塗装体験予約用CTAであり、公式LINE（フッター）とは別URLです。

## 公開時の設定（任意）

- `src/app/layout.tsx` の `metadataBase` / `canonical` / OGP画像 / favicon を本番ドメインに合わせて設定
- 画像は `next/image` を使わず通常の `<img>` で配信（Figmaの文字輪郭を再エンコードで劣化させないため）

## 注意事項

- FAQの矢印は静的なデザイン要素です。アコーディオン機能は実装していません。
- ロゴ・会場情報・店舗情報・「詳しくはHPでご確認ください」等、URL未指定の要素にはリンクを設置していません。
