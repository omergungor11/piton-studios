import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { waLink, waProps } from '../sections';
import { Label } from './shell';
import './pages.css';

/** Fiyat, SSS, iletişim ve süreç sayfalarının ilk bölümü: kapaksız, başlık ve giriş ilk ekranda. */
export async function PageHead({ label, title, lead, leadClassName, dark, children }: {
  label: string;
  title: string;
  lead?: string;
  leadClassName?: string;
  /** Açık yüzey yerine sayfanın diğer bölümleri gibi koyu zemin (iletişim). */
  dark?: boolean;
  children?: ReactNode;
}) {
  const wa = await waProps();
  return (
    <section className={`home-section home-about home-about--direct${dark ? '' : ' surface-white'} inner-pages-head`} data-surface-layer={dark ? undefined : 'silk'} data-bend="0" id="about" data-section-label={label} {...wa('about')}>
      <div className="about__pin about__pin--stage">
        <Label n={1}>{label}</Label>
        <h1 className="home-section__heading inner-pages-head__title">{title}</h1>
        {lead ? <p className={`inner-pages-head__lead${leadClassName ? ` ${leadClassName}` : ''}`}>{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

/** Sayfanın son cümlesi; bir ya da iki eylem. */
export async function PageClosing({ title, text, action, secondary, whatsapp = true }: {
  title: string;
  text?: string;
  action?: { href: string; label: string };
  secondary?: { href: string; label: string };
  whatsapp?: boolean;
}) {
  const [home, t] = await Promise.all([getTranslations('homeV2'), getTranslations('v2Inner')]);
  return (
    <section className="home-section inner-closing inner-pages-closing" id="next">
      <h2 className="home-section__heading" data-reveal="fade">{title}</h2>
      {text ? <p className="inner-pages-closing__text">{text}</p> : null}
      <div className="inner-pages-closing__actions">
        {action ? <a href={action.href} className="btn-white btn-glass">{action.label}</a> : null}
        {whatsapp ? <a href={waLink(home('wa.default.message'))} className={`btn-white btn-glass${secondary || action ? ' btn-glass--quiet' : ''}`} target="_blank" rel="noopener">{t('write')}</a> : null}
        {secondary ? <a href={secondary.href} className="btn-white btn-glass btn-glass--quiet">{secondary.label}</a> : null}
      </div>
    </section>
  );
}
