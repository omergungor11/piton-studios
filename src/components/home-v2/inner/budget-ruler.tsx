'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import { WHATSAPP_URL } from '@/components/v2/contact';

export interface BudgetBand {
  key: string;
  name: string;
  price: string;
  min: number;
  /** Yoksa üst sınırı açık bant ("150.000 ₺+"). */
  max?: number;
}

type Copy = Record<'input' | 'fits' | 'start' | 'none' | 'cta' | 'message' | 'note', string>;

/** Cetvelin adımları: fiyatlar 10 binden 500 bine yayıldığı için ölçek logaritmik. */
const STEPS = 400;

/** Bütçe cetveli: tutamak çekilir, ışık çizgisi bantların üstünden geçer; alt sınırını aştığı paketler yanar. */
export default function BudgetRuler({ bands, copy, locale, currency }: { bands: BudgetBand[]; copy: Copy; locale: string; currency: 'TRY' | 'EUR' }) {
  const low = Math.min(...bands.map((b) => b.min)) * 0.8;
  const high = Math.max(...bands.map((b) => b.max ?? b.min)) * 1.1;
  const at = (value: number) => Math.log(value / low) / Math.log(high / low);
  const [step, setStep] = useState(() => Math.round(at(currency === 'TRY' ? 75_000 : 1_650) * STEPS));
  const raw = low * Math.pow(high / low, step / STEPS);
  const unit = Math.pow(10, Math.floor(Math.log10(raw)) - 1) * (currency === 'TRY' ? 5 : 5);
  const budget = Math.round(raw / unit) * unit;
  const money = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(budget);
  const shown = currency === 'TRY' ? `${money} ₺` : `€${money}`;
  const fits = bands.filter((b) => budget >= b.min);

  return (
    <div className="ruler" style={{ '--at': step / STEPS } as CSSProperties}>
      <p className="ruler__value" aria-hidden="true">{shown}</p>
      <div className="ruler__field">
        <ul className="ruler__bands">
          {bands.map((band) => {
            const from = at(band.min);
            const to = band.max ? at(band.max) : 1;
            const on = budget >= band.min;
            return (
              <li key={band.key} className={`ruler__band${on ? ' is-on' : ''}${band.max ? '' : ' is-open'}`} style={{ '--from': from, '--to': to } as CSSProperties}>
                <p>
                  <span>{band.name}</span>
                  <span className="ruler__price">{band.price}</span>
                  <span className="visually-hidden">{on ? copy.fits : copy.start}</span>
                </p>
                <span className="ruler__bar" aria-hidden="true"></span>
              </li>
            );
          })}
        </ul>
        <span className="ruler__line" aria-hidden="true"></span>
        <input
          type="range"
          className="ruler__input"
          min={0}
          max={STEPS}
          value={step}
          aria-label={copy.input}
          aria-valuetext={shown}
          onChange={(event) => setStep(Number(event.target.value))}
        />
      </div>
      <div className="ruler__foot">
        <p aria-live="polite">{fits.length ? `${copy.fits}: ${fits.map((b) => b.name).join(', ')}` : copy.none}</p>
        <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(copy.message.replace('{budget}', shown))}`} className="btn-white btn-glass" target="_blank" rel="noopener">{copy.cta}</a>
      </div>
      <p className="ruler__note">{copy.note}</p>
    </div>
  );
}
