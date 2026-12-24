// Nexos Investment (canlı: www.nexosinvestment.com) beş dil ekranları. Yalnız sayfa açar ve kaydırır; form, giriş, panel yok.
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const B = "https://www.nexosinvestment.com";
const YOL = { tr: ["", "/emlak"], en: ["/en", "/en/properties"], ru: ["/ru", "/ru/nedvizhimost"], fa: ["/fa", "/fa/emlak"], de: ["/de", "/de/immobilien"] };
const ilan = process.argv[2]; // isteğe bağlı: ilan slug'ı → her dilde ilan sayfası
const b = await chromium.launch({ channel: "chrome" });
for (const [k, W, H] of [["m", 430, 932], ["d", 1440, 980]]) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [dil, [ana, liste]] of Object.entries(YOL)) {
    const sayfalar = ilan ? [["ilan", `${liste}/${ilan}`]] : [["ana", ana || "/"], ["liste", liste]];
    for (const [ad, yol] of sayfalar) {
      await p.goto(B + yol, { waitUntil: "load", timeout: 90000 }).catch(() => {}); await p.waitForTimeout(5000);
      await p.screenshot({ path: join(OUT, `${k}-${dil}-${ad}.png`) });
      console.log(k, dil, ad, p.url());
    }
  }
  await p.close();
}
await b.close();
