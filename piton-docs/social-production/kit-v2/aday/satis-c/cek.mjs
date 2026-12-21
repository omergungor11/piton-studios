// Ambalaj Cini mağazasının YEREL sürümünden (localhost:3210, 2026-12-21) ekran görüntüsü çeker. Canlı adres şu an "Yakında açılıyoruz" gösteriyor.
// Yalnız sayfa açar ve sepete tek ürün ekler (misafir sepeti, tarayıcıda). /odeme, giriş, form: hiçbiri açılmaz.
// Sonra telefon görsellerine üstten 120 px boşluk: bkz. NOT.md (ffmpeg pad).
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const B = "http://localhost:3210";
const URUN = "/urun/green-kutulu-aluminyum-folyo-45-cm-50-m";
const css = "nextjs-portal,[data-nextjs-toast],[data-nextjs-dev-tools-button]{display:none!important}";
const b = await chromium.launch({ channel: "chrome" });
for (const [k, W, H] of [["d", 1100, 748], ["m", 500, 1081]]) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  const go = async (y, scroll = 0, ad) => {
    await p.goto(B + y, { waitUntil: "load", timeout: 120000 }); await p.waitForTimeout(3500);
    await p.addStyleTag({ content: css });
    // masaüstünde yapışkan üst çubuk içeriği kesiyor: kaydırmadan önce normal akışa al
    if (k === "d") await p.evaluate(() => { for (const e of document.querySelectorAll("header, header *, nav")) { const c = getComputedStyle(e); if ((c.position === "sticky" || c.position === "fixed") && parseFloat(c.top) < 5) e.style.position = "static"; } });
    await p.evaluate((s) => window.scrollTo(0, s), scroll); await p.waitForTimeout(900);
    if (ad) await p.screenshot({ path: join(OUT, `${k}-${ad}.png`) });
  };
  if (k === "d") {
    await go("/kategori/kagit-urunleri", 480, "kategori");
    await go("/kargo-ve-teslimat", 255, "kargo");
    await go("/ara?q=folyo", 560, "ara");
  } else {
    await go("/ara?q=folyo", 330, "ara");
    await go(URUN, 640, "urun");
    await go(URUN, 1000, "urun-alt");
  }
  await go(URUN);
  await p.getByRole("button", { name: "Sepete Ekle" }).first().click(); await p.waitForTimeout(2000);
  await go("/sepet", k === "d" ? 300 : 120, "sepet");
  await p.close();
}
await b.close();
