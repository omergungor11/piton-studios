'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { WHATSAPP_URL } from '@/components/v2/contact';
import { CHECK_KEYS, DESCRIPTION_RANGE, LCP_TARGET, TITLE_RANGE } from '@/lib/site-check/types';
import type { CheckErrorCode, CheckKey, GoogleResponse, GoogleScores, GoogleStrategy, SiteCheckResponse, SiteFacts } from '@/lib/site-check/types';
import ScanCanvas from './scan-canvas';
import './site-check.css';

type State = 'ok' | 'bad' | 'unknown';
interface Finding {
  state: State;
  /** `checks.<anahtar>` altındaki sonuç cümlesi. */
  text: string;
  values?: { count: number } | { seconds: number };
}
interface Run {
  facts: SiteFacts | null;
  /** `undefined`: sürüyor, `null`: alınamadı. */
  scores: GoogleScores | null | undefined;
  image: string | null | undefined;
  /** Telefon ölçümünün görüntüsü: masaüstü ölçümü başarısızsa sahnede bu gösterilir. */
  phoneImage: string | null;
  quota: boolean;
}
const EMPTY: Run = { facts: null, scores: undefined, image: undefined, phoneImage: null, quota: false };

const simple = (value: boolean | null): Finding => (value === null ? { state: 'unknown', text: 'unknown' } : value ? { state: 'ok', text: 'ok' } : { state: 'bad', text: 'bad' });
const length = (count: number, [min, max]: readonly [number, number]): Finding => {
  if (!count) return { state: 'bad', text: 'none' };
  return { state: count < min || count > max ? 'bad' : 'ok', text: count < min ? 'short' : count > max ? 'long' : 'ok', values: { count } };
};
function finding(key: CheckKey, { facts, scores }: Run): Finding | null {
  if (!facts) return null;
  if (key === 'speed') {
    if (scores === undefined) return null;
    if (scores?.seconds == null) return { state: 'unknown', text: 'unknown' };
    const ok = scores.seconds <= LCP_TARGET;
    return { state: ok ? 'ok' : 'bad', text: ok ? 'ok' : 'bad', values: { seconds: scores.seconds } };
  }
  if (key === 'title') return length(facts.titleLength, TITLE_RANGE);
  if (key === 'description') return length(facts.descriptionLength, DESCRIPTION_RANGE);
  return simple({ https: facts.https, share: facts.shareImage, whatsapp: facts.whatsapp, phone: facts.phone, sitemap: facts.sitemap }[key]);
}

const SCORES = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;

async function post<T>(path: string, body: unknown, signal: AbortSignal): Promise<T | null> {
  try {
    const response = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal });
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export default function SiteCheck({ privacyHref }: { privacyHref?: string }) {
  const t = useTranslations('v2InnerSiteCheck');
  const current = useRef<AbortController | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<CheckErrorCode | null>(null);
  const [run, setRun] = useState<Run>(EMPTY);
  const [calm, setCalm] = useState(false);

  useEffect(() => () => current.current?.abort(), []);

  const { facts, scores } = run;
  const image = run.image === null ? run.phoneImage : run.image;
  const measuring = Boolean(facts) && (scores === undefined || run.image === undefined);
  const busy = checking || measuring;
  const findings = CHECK_KEYS.map((key) => ({ key, result: finding(key, run) }));
  const missing = findings.filter(({ result }) => result?.state === 'bad');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const typed = field.current?.value.trim() ?? '';
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    const { signal } = controller;
    setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!e.currentTarget.closest('.reduce-motion'));
    setRun(EMPTY);
    setError(null);
    if (!typed) {
      setChecking(false);
      setError('invalid');
      field.current?.focus();
      return;
    }
    setChecking(true);
    const answer = await post<SiteCheckResponse>('/api/site-check', { url: typed }, signal);
    if (signal.aborted) return;
    setChecking(false);
    if (!answer?.ok) {
      setError(answer?.error ?? 'failed');
      return;
    }
    setRun({ ...EMPTY, facts: answer.facts });

    const measure = async (strategy: GoogleStrategy) => {
      const google = await post<GoogleResponse>('/api/site-check/google', { url: answer.facts.url, strategy }, signal);
      if (signal.aborted) return;
      setRun((before) => ({
        ...before,
        quota: before.quota || Boolean(google && !google.ok && (google.error === 'quota' || google.error === 'rateLimit')),
        ...(strategy === 'mobile' ? { scores: google?.ok && google.strategy === 'mobile' ? google.scores : null, phoneImage: google?.ok && google.strategy === 'mobile' ? google.image : null } : { image: google?.ok && google.strategy === 'desktop' ? google.image : null }),
      }));
    };
    void measure('mobile');
    void measure('desktop');
  };

  const done = Boolean(facts) && !measuring;
  const status = checking ? t('checking') : measuring ? t('measuring') : done ? t('summary', { count: missing.length }) : '';
  const message = facts
    ? missing.length
      ? t('waMissing', { host: facts.host, list: missing.map(({ key }) => t(`checks.${key}.name`)).join(', ') })
      : t('waClean', { host: facts.host })
    : '';

  return (
    <div className="site-check">
      <div className="site-check__head">
        <h1 className="home-section__heading site-check__title">{t('title')}</h1>
        <div>
          <form className="site-check__form" onSubmit={submit} noValidate>
            <label className="visually-hidden" htmlFor="site-check-url">{t('field')}</label>
            <input ref={field} id="site-check-url" name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={500} placeholder={t('placeholder')} aria-invalid={error ? true : undefined} aria-describedby="site-check-note" />
            <button type="submit" disabled={checking}>{t('submit')}</button>
          </form>
          {error ? <p className="site-check__error" role="alert">{t(`errors.${error}`)}</p> : null}
          <p className="site-check__note" id="site-check-note">
            {t('note')} {privacyHref ? <a href={privacyHref}>{t('privacy')}</a> : null}
          </p>
        </div>
      </div>

      <div className={`site-check__stage${image ? ' is-scanned' : ''}${calm ? ' is-calm' : ''}`}>
        <div className="site-check__picture">
          <ScanCanvas busy={busy} image={image ?? null} label={facts ? t('picture', { host: facts.host }) : ''} calm={calm} />
          <p className="site-check__status" role="status">{status}</p>
        </div>
        <ul className="site-check__list">
          {findings.map(({ key, result }, i) => (
            <li key={key} data-state={result?.state ?? (facts ? 'wait' : 'idle')} style={{ '--i': i } as CSSProperties}>
              {result ? <strong>{t(`checks.${key}.${result.text}`, result.values)}</strong> : <span>{facts && key === 'speed' ? t('checks.speed.wait') : t(`checks.${key}.name`)}</span>}
              {result?.state === 'bad' ? <small>{t(`checks.${key}.fix`)}</small> : null}
            </li>
          ))}
        </ul>

        {facts ? (
          <div className="site-check__result">
            {scores ? (
              <dl className="site-check__scores">
                {SCORES.map((key) =>
                  scores[key] === null ? null : (
                    <div key={key}>
                      <dt>{t(`scores.${key}`)}</dt>
                      <dd>{scores[key]}</dd>
                    </div>
                  ),
                )}
                <p>{t('scores.note')}</p>
              </dl>
            ) : scores === undefined ? null : (
              <p className="site-check__note">{t(run.quota ? 'googleQuota' : 'googleFailed')}</p>
            )}
            <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} className="btn-white btn-glass" target="_blank" rel="noopener">{t(missing.length ? 'ask' : 'askClean')}</a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
