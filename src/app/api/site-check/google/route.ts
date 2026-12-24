import { NextResponse } from 'next/server';
import { parsePublicUrl } from '@/lib/site-check/fetch-public';
import { runGoogle } from '@/lib/site-check/google';
import { createLimit, fromOtherSite } from '@/lib/site-check/limit';
import type { GoogleResponse } from '@/lib/site-check/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 180;

// Her kontrol iki ölçüm ister: telefon (puanlar) ve masaüstü (ekran görüntüsü).
const limited = createLimit(20);
const reply = (body: GoogleResponse, status = 200) => NextResponse.json<GoogleResponse>(body, { status });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown; strategy?: unknown } | null;
  if (fromOtherSite(request) || typeof body?.url !== 'string' || (body.strategy !== 'mobile' && body.strategy !== 'desktop')) return reply({ ok: false, error: 'invalid' }, 400);
  let url: URL;
  try {
    url = parsePublicUrl(body.url);
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400);
  }
  if (limited(request)) return reply({ ok: false, error: 'rateLimit' }, 429);
  return reply(await runGoogle(url, body.strategy));
}
