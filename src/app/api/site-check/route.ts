import { NextResponse } from 'next/server';
import { checkSite } from '@/lib/site-check/check';
import { CheckError } from '@/lib/site-check/fetch-public';
import { createLimit, fromOtherSite } from '@/lib/site-check/limit';
import type { CheckErrorCode, SiteCheckResponse } from '@/lib/site-check/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 45;

const limited = createLimit(10);
const STATUS: Partial<Record<CheckErrorCode, number>> = { invalid: 400, rateLimit: 429, failed: 500 };
const fail = (error: CheckErrorCode) => NextResponse.json<SiteCheckResponse>({ ok: false, error }, { status: STATUS[error] ?? 200 });

export async function POST(request: Request) {
  if (fromOtherSite(request)) return fail('invalid');
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  if (typeof body?.url !== 'string') return fail('invalid');
  if (limited(request)) return fail('rateLimit');
  try {
    return NextResponse.json<SiteCheckResponse>({ ok: true, facts: await checkSite(body.url) });
  } catch (error) {
    if (error instanceof CheckError) return fail(error.code);
    console.error('[site-check] beklenmeyen hata', (error as Error).name);
    return fail('failed');
  }
}
