// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const SITE_TITLE = "TOKYO OUTDOOR SHOW 2026｜PAPAMAMA CARS";
const SITE_DESC =
  "PAPAMAMA CARSがTOKYO OUTDOOR SHOW 2026に出店。会場での相談予約、塗装体験予約を受け付けています。";

const GTM_ID = "GTM-KPB2C8K";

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
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-base" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <script dangerouslySetInnerHTML={{ __html: debugScript }} />
        {children}
      </body>
    </html>
  );
}
