import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { PHONE_HREF, WHATSAPP_URL } from '@/components/v2/contact';
import { InnerShell } from './shell';
import { PageClosing, PageHead } from './pages-head';
import ContactForm from './contact-form';
import ContactMotion from './contact-motion';
import { SOCIAL_ICONS } from './social-icons';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/piton-studios' },
  { label: 'Instagram', href: 'https://instagram.com/pitonstudios' },
  { label: 'Behance', href: 'https://www.behance.net/pitonstudios' },
  { label: 'GitHub', href: 'https://github.com/omergungor11' },
  { label: 'Dribbble', href: 'https://dribbble.com/omer-faruk-arlec' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100089359021738' },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~014180d98345b05f82' },
  { label: 'Fiverr', href: 'https://www.fiverr.com/users/pitonstudios/portfolio' },
] as const;

export default async function ContactPage() {
  const locale = (await getLocale()) as Locale;
  const [t, tp, tc] = await Promise.all([getTranslations('contact'), getTranslations('v2InnerPages.contact'), getTranslations('common')]);
  return (
    <InnerShell page="contact">
      <PageHead label={tc('contact')} title={tp('title')} lead={tp('lead')} dark>
        <div className="inner-pages-contact">
          <div className="inner-pages-contact__channels">
            <h2 className="visually-hidden">{tp('channels')}</h2>
            <ul className="inner-pages-channels">
              <li>
                <a href="mailto:hi@pitonstudios.com">
                  <span className="inner-pages-channels__label">{t('email')}</span>
                  <span className="inner-pages-channels__value">hi@pitonstudios.com</span>
                  <span className="inner-pages-channels__note">{tp('emailNote')}</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <span className="inner-pages-channels__label">{t('whatsapp')}</span>
                  <span className="inner-pages-channels__value">+90 543 950 07 50</span>
                  <span className="inner-pages-channels__note">{tp('whatsappNote')}</span>
                </a>
              </li>
              <li>
                <a href={PHONE_HREF}>
                  <span className="inner-pages-channels__label">{t('phone')}</span>
                  <span className="inner-pages-channels__value">+90 543 950 07 50</span>
                  <span className="inner-pages-channels__note">{tp('phoneNote')}</span>
                </a>
              </li>
              <li>
                <div>
                  <span className="inner-pages-channels__label">{t('studio')}</span>
                  <span className="inner-pages-channels__value">{t('studioLocation')}</span>
                  <span className="inner-pages-channels__note">{tp('studioNote')}</span>
                </div>
              </li>
            </ul>
            <nav aria-label={tp('socials')} className="inner-pages-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} data-tooltip-title={s.label}>
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS[s.label]} /></svg>
                </a>
              ))}
            </nav>
          </div>
          <ContactForm privacyHref={getPathname({ locale, href: '/privacy' })} />
        </div>
      </PageHead>
      <PageClosing whatsapp={false} title={tp('projectsTitle')} action={{ href: getPathname({ locale, href: '/projects' }), label: tp('projectsCta') }} />
      <ContactMotion />
    </InnerShell>
  );
}
