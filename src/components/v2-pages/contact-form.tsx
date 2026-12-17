'use client';

import '@/styles/v2/pages/pages.css';
import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { track } from '@vercel/analytics';
import { Link } from '@/components/navigation/intent-link';
import { ArrowIcon } from '@/components/v2/icons';
import type { ContactResponse } from '@/lib/contact';
import { LEGAL_READY } from '@/lib/legal';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const EMPTY = { name: '', email: '', phone: '', message: '' };

/** İletişim formu: /api/contact sözleşmesi, bal kupu ve hata/başarı durumları eski sürümle aynı. */
export default function ContactForm() {
  const t = useTranslations('contact');
  const tp = useTranslations('v2Pages.contact');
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
      <div className="v2-pages-sent" role="status" aria-live="polite">
        <h3 className="v2-title">{t('sent').replace(/^✓\s*/, '')}</h3>
        <p className="v2-lead v2-muted">{t('sentDetail')}</p>
        <button type="button" className="v2-button v2-button--ghost" onClick={() => setStatus('idle')}>
          {tp('formTitle')}
        </button>
      </div>
    );
  }

  return (
    <form className="v2-pages-form" onSubmit={onSubmit} aria-labelledby="v2-contact-form-title">
      <h2 className="v2-title" id="v2-contact-form-title">
        {tp('formTitle')}
      </h2>
      <div className="v2-pages-form__grid">
        <div className="v2-pages-field">
          <label htmlFor="name">{t('name')}</label>
          <input id="name" name="name" type="text" autoComplete="name" required placeholder={t('namePlaceholder')} value={form.name} onChange={set('name')} />
        </div>
        <div className="v2-pages-field">
          <label htmlFor="email">{t('email')}</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder={t('emailPlaceholder')} value={form.email} onChange={set('email')} />
        </div>
        <div className="v2-pages-field v2-pages-field--full">
          <label htmlFor="phone">{t('phone')}</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={t('phonePlaceholder')} value={form.phone} onChange={set('phone')} />
        </div>
        <div className="v2-pages-field v2-pages-field--full">
          <label htmlFor="message">{t('message')}</label>
          <textarea id="message" name="message" rows={5} required minLength={10} placeholder={t('messagePlaceholder')} value={form.message} onChange={set('message')} />
        </div>
      </div>

      {/* Bal kupu: gözden ve ekran okuyucudan gizli, yalnızca botlar doldurur. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      <div className="v2-pages-form__foot">
        <button type="submit" className="v2-button" disabled={status === 'sending'}>
          {status === 'sending' ? t('sending') : t('submit')} {status === 'sending' ? null : <ArrowIcon />}
        </button>
        {LEGAL_READY ? (
          <p className="v2-pages-form__legal">
            {t.rich('formLegal', {
              link: (chunks) => <Link href="/privacy">{chunks}</Link>,
            })}
          </p>
        ) : null}
      </div>

      <div className="v2-pages-form__status" role="status" aria-live="polite">
        {status === 'error' ? (
          <p data-error>
            {t(errorKey)} <a href="mailto:hi@pitonstudios.com">hi@pitonstudios.com</a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
