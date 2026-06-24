// src/config/links.ts
// すべての外部URLをここで一元管理する。
// 各コンポーネントへURLを直接ベタ書きしないこと。

export const siteLinks = {
  reservation: {
    // 相談予約（ファーストビュー／FLOWの「相談予約はこちら」）
    consultation:
      "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=tQBGku",

    // 塗装体験予約（ファーストビュー／塗装体験セクションの「LINE予約はこちら」／FLOWの「塗装体験はこちら」）
    paintExperience:
      "https://s.lmes.jp/landing-qr/2007227153-vjoL5182?uLand=IicQiW",
  },

  social: {
    instagram: "https://www.instagram.com/papamamacars/",

    facebook: "https://www.facebook.com/papamamacars?locale=ja_JP",

    // 公式LINEアカウント（予約用LINEとは別物。混同しないこと）
    line: "https://line.me/R/ti/p/@189cehbk",
  },
} as const;
