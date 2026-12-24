import { lookup, type LookupAddress } from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import { BlockList, isIP, type LookupFunction } from 'node:net';
import type { Readable } from 'node:stream';
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib';
import type { CheckErrorCode } from './types';

/**
 * Ziyaretçinin yazdığı adresi sunucudan güvenle açar (SSRF koruması).
 * İç ağ kontrolü bağlantının kendi DNS sorgusunda yapılır: önce sorgulayıp sonra bağlanmak, arada değişen
 * kayda (DNS rebinding) açık kalırdı. Yönlendirmeler elle izlenir, her adım aynı kontrolden geçer.
 */

export class CheckError extends Error {
  constructor(public readonly code: CheckErrorCode) {
    super(code);
  }
}

const USER_AGENT = 'Mozilla/5.0 (compatible; PitonSiteCheck/1.0; +https://www.pitonstudios.com/tr/site-kontrolu)';
const MAX_REDIRECTS = 5;
const CERTIFICATE = /CERT|SELF_SIGNED|UNABLE_TO_VERIFY/;

const blocked4 = new BlockList();
for (const [net, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
] as const) blocked4.addSubnet(net, prefix, 'ipv4');

// IPv6'da yalnız genel adres alanı açık; içindeki tünel ve belge aralıkları kapalı.
const public6 = new BlockList();
public6.addSubnet('2000::', 3, 'ipv6');
const blocked6 = new BlockList();
for (const [net, prefix] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]] as const) blocked6.addSubnet(net, prefix, 'ipv6');

export function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return !blocked4.check(address, 'ipv4');
  if (family === 6) return public6.check(address, 'ipv6') && !blocked6.check(address, 'ipv6');
  return false;
}

const safeLookup: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { ...options, all: true }, (error, found) => {
    const list = found as LookupAddress[] | undefined;
    if (error || !list?.length) return callback(error ?? new CheckError('notFound'), '', 4);
    if (list.some((entry) => !isPublicAddress(entry.address))) return callback(new CheckError('invalid'), '', 4);
    if (options.all) return callback(null, list);
    callback(null, list[0].address, list[0].family);
  });
};

/** Yalnız herkese açık bir alan adı kabul edilir: IP, port, kullanıcı adı ve http dışı şema yok. */
export function parsePublicUrl(input: string): URL {
  const text = input.trim();
  if (!text || text.length > 500) throw new CheckError('invalid');
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    throw new CheckError('invalid');
  }
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port || isIP(host) || !/^[^.]+(\.[^.]+)+$/.test(host)) throw new CheckError('invalid');
  url.hash = '';
  return url;
}

interface PageResponse {
  url: URL;
  status: number;
  contentType: string;
  body: Buffer;
}

function requestOnce(url: URL, signal: AbortSignal, maxBytes: number): Promise<PageResponse & { location?: string }> {
  return new Promise((resolve, reject) => {
    const request = (url.protocol === 'https:' ? https : http).request(
      url,
      {
        agent: false,
        signal,
        lookup: safeLookup,
        headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'accept-encoding': 'gzip, br, deflate', 'accept-language': 'tr,en;q=0.8' },
      },
      (response) => {
        const status = response.statusCode ?? 0;
        const base = { url, status, contentType: response.headers['content-type'] ?? '' };
        if (status >= 300 && status < 400 && response.headers.location) {
          response.destroy();
          return resolve({ ...base, body: Buffer.alloc(0), location: response.headers.location });
        }
        const encoding = response.headers['content-encoding']?.toLowerCase();
        const decoder = encoding === 'gzip' ? createGunzip() : encoding === 'br' ? createBrotliDecompress() : encoding === 'deflate' ? createInflate() : null;
        const stream: Readable = decoder ? response.pipe(decoder) : response;
        const chunks: Buffer[] = [];
        let size = 0;
        // Sınır açılmış veriye uygulanır: küçük görünüp belleği dolduran sıkıştırılmış yanıt da burada kesilir.
        const finish = () => {
          response.destroy();
          decoder?.destroy();
          resolve({ ...base, body: Buffer.concat(chunks).subarray(0, maxBytes) });
        };
        stream.on('data', (chunk: Buffer) => {
          chunks.push(chunk);
          size += chunk.length;
          if (size >= maxBytes) finish();
        });
        stream.on('end', finish);
        stream.on('error', reject);
        if (decoder) response.on('error', reject);
      },
    );
    request.on('error', reject);
    request.end();
  });
}

export async function fetchPublic(start: URL, { signal, maxBytes }: { signal: AbortSignal; maxBytes: number }): Promise<PageResponse> {
  let url = start;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    let page;
    try {
      page = await requestOnce(url, signal, maxBytes);
    } catch (error) {
      if (error instanceof CheckError) throw error;
      if (signal.aborted) throw new CheckError('timeout');
      const code = (error as NodeJS.ErrnoException).code;
      if (code === 'ENOTFOUND' || code === 'ENODATA') throw new CheckError('notFound');
      throw new CheckError(CERTIFICATE.test(code ?? '') ? 'certificate' : 'unreachable');
    }
    if (!page.location) return page;
    let next: URL;
    try {
      next = new URL(page.location, url);
    } catch {
      throw new CheckError('unreachable');
    }
    url = parsePublicUrl(next.href);
  }
  throw new CheckError('unreachable');
}
