// Satır 02 yerel sunucusu. Proje ekranları sitenin kendi klasöründen okunur (kopya tutulmaz):
// /assets/ekran/<slug>.webp → public/assets/previews/desktop, <slug>-m.webp → mobile.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = dirname(fileURLToPath(import.meta.url));
const PREVIEWS = resolve(ROOT, "../../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mp4": "video/mp4", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png" };

export async function sunucu(port = 0) {
  const server = createServer(async (req, res) => {
    try {
      const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const e = u.match(/^\/assets\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/);
      // kit-v2/ekran/ altındaki dosya sitenin önizlemesinin yerine geçer
      const own = e && resolve(ROOT, "../ekran", e[1] + (e[2] || "") + ".webp");
      const p = e ? (existsSync(own) ? own : join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp")) : resolve(ROOT, "." + u);
      if (!e && !p.startsWith(ROOT)) throw 0;
      const body = await readFile(p);
      res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => server.listen(port, "127.0.0.1", r));
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

// Doğrudan çalıştırılırsa tarayıcı önizlemesi için açık kalır: node satir-02/sunucu.mjs [port]
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log((await sunucu(+process.argv[2] || 4520)).base);
