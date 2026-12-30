import { LangSwitch } from "./LangSwitch";
import { StoreLink } from "./StoreLink";
import { ASSET_PREFIX, type Locale } from "./site";

export function LandingPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh-TW";
  const legal = "https://ievolnds.github.io/drift-legal/";
  const query = zh ? "?lang=zh" : "?lang=en";
  return (
    <main id="top">
      <div className="cover" style={{ backgroundImage: 'url("' + ASSET_PREFIX + '/sea.webp")' }}>
        <LangSwitch current={locale} />
        <h1>drift<span aria-hidden="true">.</span></h1>
      </div>
      <div id="download">
        <StoreLink store="apple" placement="hero" locale={locale} />
        <StoreLink store="google" placement="hero" locale={locale} />
      </div>
      <footer>
        <nav>
          <a href={legal + "privacy.html" + query}>{zh ? "隱私權政策" : "Privacy"}</a>
          <a href={legal + "support.html" + query}>{zh ? "支援" : "Support"}</a>
          <a href="mailto:howiechen.hc@gmail.com">{zh ? "聯絡我們" : "Contact"}</a>
        </nav>
        <small>{zh
          ? "Apple 與 Apple 標誌是 Apple Inc. 在美國及其他國家或地區註冊的商標。Google Play 與 Google Play 標誌是 Google LLC 的商標。"
          : "Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC."}</small>
      </footer>
    </main>
  );
}
