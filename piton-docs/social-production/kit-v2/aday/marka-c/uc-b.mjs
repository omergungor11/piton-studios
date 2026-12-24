// piton-docs/logo/final/sosyal-3b.html'i açar, saydam 3B işaret görsellerini gorsel/ altına yazar.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "../../node_modules/playwright-core/index.mjs";
const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, "../../../../logo");
const T = { ".html": "text/html", ".js": "text/javascript", ".txt": "text/plain" };
const s = createServer(async (q, a) => { try { const p = resolve(ROOT, "." + decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!p.startsWith(ROOT)) throw 0; const d = await readFile(p); a.writeHead(200, { "content-type": T[extname(p)] || "application/octet-stream" }); a.end(d); } catch { a.writeHead(404); a.end(); } });
await new Promise((r) => s.listen(0, "127.0.0.1", r));
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu"] });
const p = await b.newPage();
p.on("console", (m) => console.log(m.text())); p.on("pageerror", (e) => console.log("hata", e.message));
await p.goto(`http://127.0.0.1:${s.address().port}/final/sosyal-3b.html`);
await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 120000 });
for (const [ad, u] of Object.entries(await p.evaluate(() => window.OUT))) { await writeFile(join(HERE, "gorsel", `isaret-${ad}.png`), Buffer.from(u.split(",")[1], "base64")); console.log(ad); }
await b.close(); s.close();
