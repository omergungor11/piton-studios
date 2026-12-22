'use client';

import { useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import { WHATSAPP_URL } from '@/components/v2/contact';
import { PACKAGE_FACTORS, estimate, formatMoney, type Answers, type Band, type Factor, type PackageKey } from '@/lib/pricing';

export interface FinderPackage extends Band {
  key: PackageKey;
  name: string;
  delivery: string;
  after: string;
}
export type FinderCopy = Record<'type' | 'delivery' | 'after' | 'open' | 'openNote' | 'cta' | 'message', string> & {
  q: Record<Factor, { name: string; options: string[] }>;
};

const START: Answers = { scope: 1, design: 1, content: 0, languages: 0, integrations: 0 };
const noop = () => () => {};
const readPackage = () => new URLSearchParams(window.location.search).get('is');

/** Kapsam seçici: iş ve kapsam seçilince paketin bandı daralır. Hizmet sayfaları `?is=<paket>` ile işi seçili açar. */
export default function PriceFinder({ packages, copy, currency }: { packages: FinderPackage[]; copy: FinderCopy; currency: 'TRY' | 'EUR' }) {
  const asked = useSyncExternalStore(noop, readPackage, () => null);
  const [picked, setPicked] = useState<PackageKey | null>(null);
  const [answers, setAnswers] = useState(START);
  const current = packages.find((p) => p.key === (picked ?? asked)) ?? packages[1];
  const factors = PACKAGE_FACTORS[current.key];
  const range = estimate(current, factors, answers);
  const money = (value: number) => formatMoney(value, currency);
  // Türkçede para birimi sonda bir kez yazılır: 45.000–75.000 ₺
  const from = range ? (currency === 'TRY' ? money(range.from).replace(/\s*₺$/, '') : money(range.from)) : money(current.min);
  const to = range ? money(range.to) : copy.open;
  const shown = range ? `${from}–${to}` : `${from} ${to}`;
  const choices = factors.map((f) => `${copy.q[f].name}: ${copy.q[f].options[answers[f]]}`).join(', ');
  const message = copy.message.replace('{package}', current.name).replace('{choices}', choices).replace('{range}', shown);

  return (
    <div className="price-finder">
      <div className="price-finder__types" role="group" aria-label={copy.type}>
        {packages.map((p) => (
          <button key={p.key} type="button" className="price-pick" aria-pressed={p.key === current.key} onClick={() => setPicked(p.key)}>{p.name}</button>
        ))}
      </div>
      <div className="price-finder__questions">
        {factors.map((f) => (
          <div key={f} className="price-finder__q" role="group" aria-label={copy.q[f].name}>
            <span>{copy.q[f].name}</span>
            <div className="price-finder__options">
              {copy.q[f].options.map((option, i) => (
                <button key={option} type="button" className="price-pick price-pick--quiet" aria-pressed={answers[f] === i} onClick={() => setAnswers((a) => ({ ...a, [f]: i }))}>{option}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="price-finder__price">
        <p className="price-finder__name">{current.name}</p>
        <p className="price-finder__range" aria-live="polite">
          <span>{range ? `${from}–` : from}</span> <span>{to}</span>
        </p>
        <span
          className={`price-finder__band${range ? '' : ' is-open'}`}
          style={{ '--from': range?.start ?? 0, '--to': range?.end ?? 1 } as CSSProperties}
          aria-hidden="true"
        ></span>
        <p className="price-finder__ends">
          {current.max ? <><span>{money(current.min)}</span> <span>{money(current.max)}</span></> : <span>{copy.openNote}</span>}
        </p>
      </div>
      <div className="price-finder__end">
        <dl className="price-finder__facts">
          <dt>{copy.delivery}</dt>
          <dd>{current.delivery}</dd>
          <dt>{copy.after}</dt>
          <dd>{current.after}</dd>
        </dl>
        <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} className="btn-white btn-glass" target="_blank" rel="noopener">{copy.cta}</a>
      </div>
    </div>
  );
}
