// FurCRM canlı demosundan gerçek ekranları çeker (masaüstü 1100×748: MacBook ekran oranı, yazı gönderide okunsun diye dar; mobil 500×1081).
// Kullanım (kit-v2 içinden): node ekran/fur-crm-cek.mjs → ekran/fur-crm-kaynak/*.png
// Izgaradaki FurCRM satırının ekranları: d-veresiye-plan.png → ekran/fur-crm.webp; m-veresiye-plan.png üstüne 120 px boşluk (çentik) → ekran/fur-crm-m.webp:
//   ffmpeg -i ekran/fur-crm-kaynak/m-veresiye-plan.png -vf "pad=1000:2282:0:120:color=0xF5F2ED,crop=1000:2162:0:0" ekran/fur-crm-kaynak/m-telefon.png && cwebp -q 90 ekran/fur-crm-kaynak/m-telefon.png -o ekran/fur-crm-m.webp
import { chromium } from "../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "fur-crm-kaynak");
import { mkdirSync } from "node:fs"; mkdirSync(OUT, { recursive: true });
const URL = "https://fur-crm.vercel.app/";
const SAYFALAR = ["Gösterge Paneli", "Müşteriler (CRM)", "Cari & Finans", "Veresiye Defteri", "Teklif, Sipariş & Fatura", "Ürünler & Varyantlar"];
const ad = (s) => s.toLowerCase().replace(/[^a-zçğıöşü]+/g, "-").replace(/-+$/, "").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u");
const browser = await chromium.launch({ channel: "chrome" });
for (const [k, W, H] of [["d", 1100, 748], ["m", 500, 1081]]) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  if (k === "m") { await page.screenshot({ path: join(OUT, "m-acilis.png") }); console.log("m düğmeler:", await page.locator("button").evaluateAll((b) => b.slice(0, 12).map((x) => (x.innerText || x.getAttribute("aria-label") || "?").trim().slice(0, 30)))); }
  for (const s of SAYFALAR) {
    try {
      const l = page.getByText(s, { exact: true }).first();
      if (!(await l.isVisible())) { console.log(k, s, "görünmüyor"); continue; }
      await l.click(); await page.waitForTimeout(1200);
      // mobilde menü üstte yığılıyor: içerik başlığını ekranın üstüne getir
      if (k === "m") { await page.evaluate(() => { const h = document.querySelector("main h1, main h2, h1"); if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - 6); }); await page.waitForTimeout(500); }
      await page.screenshot({ path: join(OUT, `${k}-${ad(s)}.png`) });
      console.log("✓", k, s);
    } catch (e) { console.log("✗", k, s, e.message.split("\n")[0]); }
  }
  // Veresiye defterinde bir kaydı aç: taksit planı (toplam, ödenen, kalan). Satırın ana görseli bu.
  await page.getByText("Veresiye Defteri", { exact: true }).first().click(); await page.waitForTimeout(1000);
  await page.getByText("Zeynep & Emre Kaya").first().click(); await page.waitForTimeout(1000);
  if (k === "m") await page.evaluate(() => { const e = [...document.querySelectorAll("*")].find((x) => x.children.length === 0 && x.textContent.trim() === "Zeynep & Emre Kaya"); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 40); });
  else await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(OUT, `${k}-veresiye-plan.png`) }); console.log("✓", k, "veresiye planı");
  await page.close();
}
await browser.close();
