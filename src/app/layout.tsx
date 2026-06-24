// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_TITLE = "TOKYO OUTDOOR SHOW 2026｜PAPAMAMA CARS";
const SITE_DESC =
  "PAPAMAMA CARSがTOKYO OUTDOOR SHOW 2026に出店。会場での相談予約、塗装体験予約を受け付けています。";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESC,
  // 公開ドメインが決まったら metadataBase と canonical を設定してください。
  // metadataBase: new URL("https://example.com"),
  // alternates: { canonical: "https://example.com/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    type: "website",
    locale: "ja_JP",
    // images: ["/design/section-01-hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  // icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // PDFデザインを忠実表示するため、ユーザー操作での極端な拡大は許容しつつ既定倍率は1
};

// ?debugLinks=true でクリック領域を可視化する（公開時は完全透明）
const debugScript = `(function(){try{var p=new URLSearchParams(location.search);if(p.get('debugLinks')==='true'){document.documentElement.classList.add('debug-links');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <script dangerouslySetInnerHTML={{ __html: debugScript }} />
        {children}
      </body>
    </html>
  );
}
