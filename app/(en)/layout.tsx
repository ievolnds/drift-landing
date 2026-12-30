import type { Metadata, Viewport } from "next";
import "../globals.css";
import { MetaPixel } from "../MetaPixel";
import { ASSET_PREFIX, LANGUAGE_ALTERNATES, METADATA_BASE } from "../seo";

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
  title: "drift",
  alternates: { canonical: "/", languages: LANGUAGE_ALTERNATES },
  openGraph: {
    type: "website",
    locale: "en_US",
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

export default function EnLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <MetaPixel locale="en" />
      </body>
    </html>
  );
}
