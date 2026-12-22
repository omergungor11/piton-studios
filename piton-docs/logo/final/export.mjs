// Teslim paketini üretir: node final/export.mjs (logo/ sunucusu 127.0.0.1:4519'da açık olmalı)
import { chromium } from "../../social-production/kit-v2/node_modules/playwright-core/index.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto("http://127.0.0.1:4519/final/export.html");
await p.waitForFunction(() => window.__files, null, { timeout: 120000 }).catch(() => errs.push("zaman aşımı"));
const files = await p.evaluate(() => window.__files || {});
for (const [name, f] of Object.entries(files)) {
  const out = join(here, name); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, f.text ?? Buffer.from(f.b64, "base64"));
}
console.log(Object.keys(files).length, "dosya", errs);
await b.close();
