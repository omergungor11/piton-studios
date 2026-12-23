/** Site kontrolünün güvenlik ve ayrıştırma testleri: `pnpm test:site-check`. Ağ isteği yapmaz (yerel DNS dışında). */
import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import test from 'node:test';
import { analyzeHtml, decodeHtml } from '../src/lib/site-check/analyze';
import { CheckError, fetchPublic, isPublicAddress, parsePublicUrl } from '../src/lib/site-check/fetch-public';

test('iç ağ adresleri kapalı, genel adresler açık', () => {
  for (const ip of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '172.31.255.255', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '224.0.0.1', '255.255.255.255', '::1', '::', 'fe80::1', 'fc00::1', 'fd00::1', '::ffff:127.0.0.1', '::ffff:8.8.8.8', '64:ff9b::7f00:1', '2002:7f00:1::', '2001:db8::1', 'x'])
    assert.equal(isPublicAddress(ip), false, ip);
  for (const ip of ['8.8.8.8', '76.76.21.21', '172.32.0.1', '2606:4700::1111', '2a00:1450:4001:80b::200e']) assert.equal(isPublicAddress(ip), true, ip);
});

test('adres ayrıştırma', () => {
  for (const bad of ['', '   ', 'localhost', 'http://localhost', '127.0.0.1', 'http://2130706433', 'http://0x7f.1', '[::1]', 'http://[::ffff:127.0.0.1]/', 'ftp://ornek.com', 'file:///etc/passwd', 'javascript://ornek.com', 'https://a:b@ornek.com', 'ornek.com:8080', 'ornek', 'ornek..com', `a.${'b'.repeat(600)}`])
    assert.throws(() => parsePublicUrl(bad), CheckError, bad);
  assert.equal(parsePublicUrl(' ornek.com/yol#x ').href, 'https://ornek.com/yol');
  assert.equal(parsePublicUrl('http://ornek.com').href, 'http://ornek.com/');
  assert.equal(parsePublicUrl('şeker.com').hostname, 'xn--eker-45a.com');
});

test('iç adrese çözülen alan adına bağlanılmaz', async () => {
  let reached = false;
  const server = http.createServer((_, res) => { reached = true; res.end('ic'); }).listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  // `localhost.` nokta içerdiği için ada değil, bağlantı anındaki DNS kontrolüne takılmalı.
  const url = new URL(`http://localhost:${(server.address() as AddressInfo).port}/`);
  await assert.rejects(fetchPublic(url, { signal: AbortSignal.timeout(3000), maxBytes: 1000 }), (e: unknown) => e instanceof CheckError && e.code === 'invalid');
  assert.equal(reached, false);
  server.close();
});

test('HTML bulguları', () => {
  const long = 'kelime '.repeat(60);
  const u = new URL('https://www.ornek.com/');
  const full = analyzeHtml(`<head><title>\n Ayşe &amp; Oğlu </title><meta content='Açıklama &#39;a&#39;' name=description><meta property="og:image" content="/a.png"></head><body>${long}<a href="https://wa.me/90">w</a><a href="tel:+90">t</a></body>`, u);
  assert.deepEqual(full, { url: 'https://www.ornek.com/', host: 'ornek.com', https: true, titleLength: 11, descriptionLength: 12, shareImage: true, whatsapp: true, phone: true });
  const bare = analyzeHtml(`<title></title><!-- <meta name="description" content="yorum"> wa.me/1 --><body>${long}</body>`, u);
  assert.deepEqual([bare.titleLength, bare.descriptionLength, bare.shareImage, bare.whatsapp, bare.phone], [0, 0, false, false, false]);
  const spa = analyzeHtml('<title>Uygulama</title><div id="root"></div><script>var a=1</script>', u);
  assert.deepEqual([spa.whatsapp, spa.phone], [null, null]);
});

test('windows-1254 sayfa', () => {
  const body = Buffer.concat([Buffer.from('<meta charset="windows-1254"><title>'), Buffer.from([0xde, 0x65, 0x6b, 0x65, 0x72]), Buffer.from('</title>')]);
  assert.match(decodeHtml(body, 'text/html'), /Şeker/);
});
