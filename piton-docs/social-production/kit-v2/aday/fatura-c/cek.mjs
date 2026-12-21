// FurCRM canlı demosundan "Teklif, Sipariş & Fatura" ekranlarını çeker (yalnız gezer, hiçbir kayıt düğmesine basmaz).
// Telefon: Teklif belgesi (Siparişe Dönüştür / Doğrudan Fatura Kes düğmeleri üstte). Laptop: Satış faturası (KDV, genel toplam, Tahsilat / Yazdır).
// Kullanım (kit-v2 içinden): node aday/fatura-c/cek.mjs ; sonra telefon görseline üstten 120 px boşluk (NOT.md).
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const URL = "https://fur-crm.vercel.app/";
const browser = await chromium.launch({ channel: "chrome" });
for (const [k, W, H, sira] of [["d", 1100, 748, 0], ["m", 500, 1081, 3]]) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.getByText("Teklif, Sipariş & Fatura", { exact: true }).first().click(); await page.waitForTimeout(1200);
  // masaüstü: ilk satır = FAT-2026-0001 (fatura); mobil: dördüncü satır = TEK-2026-0004 (teklif)
  await page.getByText("Detaylar / Yazdır").nth(sira).click(); await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => /Belgelere Geri/.test(x.innerText));
    if (document.body.innerText.includes("SATIŞ FATURASI")) {
      // laptop: fatura künyesi, ürün satırı ve KDV / genel toplam görünsün
      const t = [...document.querySelectorAll("*")].find((x) => x.children.length === 0 && /^ALICI/.test(x.textContent.trim()));
      window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 90);
    } else {
      const kart = b.parentElement.getBoundingClientRect().top + scrollY;
      window.scrollTo(0, kart - 16);
    }
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(OUT, k === "d" ? "d-fatura.png" : "m-teklif.png") });
  console.log("✓", k);
  await page.close();
}
await browser.close();
