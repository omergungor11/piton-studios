// Nexos ana sayfa, beş dil, telefon. Çerez bildirimi ve alttaki sabit düğmeler (arama, WhatsApp) tıklanmadan gizlenir; başka hiçbir şeye dokunulmaz.
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const B = "https://www.nexosinvestment.com";
const b = await chromium.launch({ channel: "chrome" });
for (const [dil, yol, loc] of [["tr", "/", "tr-TR"], ["en", "/en", "en-US"], ["ru", "/ru", "ru-RU"], ["fa", "/fa", "fa-IR"], ["de", "/de", "de-DE"]]) {
  const c = await b.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2, locale: loc });
  await c.addCookies([{ name: "NEXT_LOCALE", value: dil, url: B }]);
  const p = await c.newPage();
  await p.goto(B + yol, { waitUntil: "load", timeout: 90000 }).catch(() => {}); await p.waitForTimeout(5000);
  const n = await p.evaluate(() => { let k = 0; for (const e of document.querySelectorAll("body *")) { const s = getComputedStyle(e); if (s.position === "fixed" && e.getBoundingClientRect().top > innerHeight / 2) { e.style.setProperty("display", "none", "important"); k++; } } return k; });
  await p.waitForTimeout(600);
  await p.screenshot({ path: join(OUT, `m-${dil}-ana2.png`) });
  console.log(dil, p.url(), "gizlenen", n);
  await c.close();
}
await b.close();
