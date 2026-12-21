// FurCRM canlı demosundan iki gerçek ekran çeker (masaüstü 1100×748, mobil 500×1081, 2x).
// Kullanım (kit-v2 içinden): node aday/yazilim-c/cek.mjs ; sonra telefon görseline çentik boşluğu (NOT.md).
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const browser = await chromium.launch({ channel: "chrome" });
for (const [k, W, H, sayfa, dosya] of [["d", 1100, 748, "Ürünler & Varyantlar", "d-urunler.png"], ["m", 500, 1081, "Üretim Takip Paneli", "m-uretim.png"]]) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto("https://fur-crm.vercel.app/", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.getByText(sayfa, { exact: false }).first().click(); await page.waitForTimeout(1200);
  if (k === "m") { await page.evaluate(() => { const h = document.querySelector("main h1, main h2, h1"); if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - 6); }); await page.waitForTimeout(500); }
  await page.screenshot({ path: join(OUT, dosya) }); console.log("✓", k, sayfa);
  await page.close();
}
await browser.close();
