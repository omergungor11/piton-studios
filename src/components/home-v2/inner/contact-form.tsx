'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { track } from '@vercel/analytics';
import type { ContactResponse } from '@/lib/contact';
import { LEGAL_READY } from '@/lib/legal';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const EMPTY = { name: '', email: '', phone: '', message: '' };

/** İletişim formu: /api/contact sözleşmesi, bal kupu ve hata/başarı durumları önceki sürümle aynı. */
export default function ContactForm({ privacyHref }: { privacyHref: string }) {
  const t = useTranslations('contact');
  const tp = useTranslations('v2InnerPages.contact');
  const locale = useLocale();
  const [form, setForm] = useState(EMPTY);
  const [company, setCompany] = useState(''); // bal kupu
  const [status, setStatus] = useState<Status>('idle');
  const [errorKey, setErrorKey] = useState('errorSend');

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, company, locale }),
      });
      const data = (await response.json()) as ContactResponse;
      if (data.ok) {
        setStatus('sent');
        track('contact_form_submit', { locale, path: window.location.pathname });
        setForm(EMPTY);
        return;
      }
      // Gönderilmediyse başarı gösterilmez.
      setErrorKey(data.error === 'rateLimit' ? 'errorRateLimit' : data.error === 'validation' ? 'errorValidation' : 'errorSend');
      setStatus('error');
    } catch {
      setErrorKey('errorSend');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="inner-pages-sent" role="status" aria-live="polite">
        <h2 className="inner-pages-form__title">{t('sent').replace(/^✓\s*/, '')}</h2>
        <p>{t('sentDetail')}</p>
        <button type="button" className="text-link inner-pages-sent__again" onClick={() => setStatus('idle')}>
          {tp('formTitle')}
        </button>
      </div>
    );
  }

  return (
    <form className="inner-pages-form" onSubmit={onSubmit} aria-labelledby="inner-pages-form-title">
      <h2 className="inner-pages-form__title" id="inner-pages-form-title">{tp('formTitle')}</h2>
      <div className="inner-pages-form__grid">
        <div className="inner-pages-field">
          <label htmlFor="name">{t('name')}</label>
          <input id="name" name="name" type="text" autoComplete="name" required placeholder={t('namePlaceholder')} value={form.name} onChange={set('name')} />
        </div>
        <div className="inner-pages-field">
          <label htmlFor="email">{t('email')}</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder={t('emailPlaceholder')} value={form.email} onChange={set('email')} />
        </div>
        <div className="inner-pages-field inner-pages-field--full">
          <label htmlFor="phone">{t('phone')}</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={t('phonePlaceholder')} value={form.phone} onChange={set('phone')} />
        </div>
        <div className="inner-pages-field inner-pages-field--full">
          <label htmlFor="message">{t('message')}</label>
          <textarea id="message" name="message" rows={5} required minLength={10} placeholder={t('messagePlaceholder')} value={form.message} onChange={set('message')} />
        </div>
      </div>

      {/* Bal kupu: gözden ve ekran okuyucudan gizli, yalnızca botlar doldurur. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      <div className="inner-pages-form__foot">
        <button type="submit" className="btn-white btn-glass" disabled={status === 'sending'}>
          {status === 'sending' ? t('sending') : t('submit')}
        </button>
        {LEGAL_READY ? (
          <p className="inner-pages-form__legal">
            {t.rich('formLegal', { link: (chunks) => <a href={privacyHref}>{chunks}</a> })}
          </p>
        ) : null}
      </div>

      <div className="inner-pages-form__status" role="status" aria-live="polite">
        {status === 'error' ? (
          <p data-error>
            {t(errorKey)} <a href="mailto:hi@pitonstudios.com">hi@pitonstudios.com</a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
