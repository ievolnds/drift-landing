import type { Metadata, Viewport } from "next";
import "../globals.css";
import { MetaPixel } from "../MetaPixel";
import { ASSET_PREFIX, LANGUAGE_ALTERNATES, METADATA_BASE } from "../seo";

// 繁體中文頁自成一個 root layout，才能把 <html lang> 換成 zh-Hant-TW。
// Next.js App Router 只有 root layout 會輸出 <html>，巢狀 layout 改不了它，
// 所以 en 與 zh-TW 各自放在一個 route group 底下。

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
  title: "drift",
  alternates: { canonical: "/zh-tw", languages: LANGUAGE_ALTERNATES },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    title: "drift",
    images: [{ url: ASSET_PREFIX + "/sea.webp", alt: "drift" }],
  },
  twitter: { card: "summary_large_image", title: "drift", images: [ASSET_PREFIX + "/sea.webp"] },
  icons: {
    icon: `${ASSET_PREFIX}/favicon.svg`,
    shortcut: `${ASSET_PREFIX}/favicon.svg`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11100e",
};

export default function ZhTwLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        {children}
        <MetaPixel locale="zh-TW" />
      </body>
    </html>
  );
}
