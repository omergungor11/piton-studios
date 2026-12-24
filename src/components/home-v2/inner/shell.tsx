import type { ReactNode } from 'react';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { hv2FontClassName } from '../fonts';
import { LoadingScreen, Header, FrameBottom, Footer } from '../chrome';
import { PreFooterSpacer, projectHref, waLink, waProps } from '../sections';
import { flattenRuntimeStrings } from '../runtime-strings';
import RuntimeHost from '../runtime-host';
import type { CarouselProject } from '../project-carousel';
import '../home-v2.css';
import '../home-v2-site.css';
import '../home-v2-sections.css';
import '../project-v2.css';
import './inner.css';

// İç sayfaların ortak iskeleti. Anasayfanın motoruyla çalışır: her sayfa küreyle açılır, kaydırınca küre üçgenlere
// dağılıp açık yüzeyi açar, sonunda işarete ve footer'a bağlanır. Sınıf adları ve data-* öznitelikleri runtime'ın seçicileridir.

export const pad = (n: number) => String(n).padStart(2, '0');

export function Label({ n, children }: { n: number; children: ReactNode }) {
  return (
    <p className="section-label">
      <span>{pad(n)}</span>
      {children}
    </p>
  );
}

export async function InnerShell({ page, children }: { page: string; children: ReactNode }) {
  const locale = (await getLocale()) as Locale;
  const [messages, nav, t, common, skip] = await Promise.all([getMessages(), getTranslations('homeV2.header'), getTranslations('v2Inner'), getTranslations('common'), getTranslations('homeV2')]);
  const rt = flattenRuntimeStrings(messages);
  rt['cookie.privacyHref'] = getPathname({ locale, href: '/privacy' });
  return (
    <div className={`hv2 loading ${hv2FontClassName}`} data-barba="wrapper" data-barba-prevent="" suppressHydrationWarning>
      <a className="skip-link" href="#content">{skip('skip')}</a>
      <LoadingScreen />
      <div className="canvas-container" id="canvas-container">
        <canvas className="webgl"></canvas>
      </div>
      <div className="frame">
        <Header
          homeHref={getPathname({ locale, href: '/' })}
          nav={[
            [getPathname({ locale, href: '/projects' }), nav('projects')],
            [getPathname({ locale, href: '/services' }), nav('services')],
            [getPathname({ locale, href: '/sectors' }), common('sectors')],
            [getPathname({ locale, href: '/pricing' }), t('nav.pricing')],
            [getPathname({ locale, href: '/site-check' }), common('siteCheck')],
            [getPathname({ locale, href: '/about' }), nav('about')],
            [getPathname({ locale, href: '/blog' }), t('nav.blog')],
            [getPathname({ locale, href: '/faq' }), common('faq')],
            [getPathname({ locale, href: '/contact' }), nav('contact')],
          ]}
        />
        <FrameBottom />
      </div>
      <div className="page-wrapper">
        <main id="content" tabIndex={-1} data-barba="container" data-barba-namespace={page} data-rhythm="compact" data-scroll-loop="" className="barba-container barba-container--fade">
          {children}
          <PreFooterSpacer />
          <Footer />
        </main>
      </div>
      <RuntimeHost strings={rt} />
    </div>
  );
}

/** Kapak + kürenin içindeki cümle + üçgenlerle açılan açık yüzey: her iç sayfanın girişi. */
export async function Opening(props: {
  location: string;
  title: string;
  statement: string;
  label: string;
  line1?: string;
  line2?: string;
  copy?: string[];
  /** Kürenin içinde taşınan ekran görüntüsü; virgüllü liste verilirse akan duvar. */
  image?: string;
  /** Verilirse açık yüzeyde başlık + metin yerine bu içerik durur (projeler: galeri); başlık `label` olur. */
  children?: ReactNode;
  /** Kapak ve küre olmadan doğrudan açık yüzeyle başlar (projeler). */
  direct?: boolean;
  /** `direct` ile: açık yüzey yerine sayfanın diğer bölümleri gibi koyu zemin (hizmetler). */
  dark?: boolean;
}) {
  const wa = await waProps();
  if (props.direct)
    return (
      <section className={`home-section home-about home-about--direct${props.dark ? '' : ' surface-white'}`} data-surface-layer={props.dark ? undefined : 'silk'} data-bend="0" id="about" data-section-label={props.label} {...wa('about')}>
        <div className="about__pin about__pin--stage">
          <Label n={1}>{props.label}</Label>
          <h1 className="home-section__heading">{props.label}</h1>
          {props.children}
        </div>
      </section>
    );
  return (
    <>
      <section className="hero hero--statement project-hero inner-hero" id="hero" data-orb="" data-orb-range="2.8" data-orb-start={props.image ? '2.6' : undefined} data-orb-project={props.image} data-section-label={props.label} {...wa('default')}>
        <div className="hero__content">
          <span className="hero__location">{props.location}</span>
          <h1 className="hero__title">{props.title}</h1>
        </div>
      </section>
      <section className="studio-description" id="studio-description" data-scroll-next="" data-scroll-position="middle" data-background-waves="off">
        <div className="studio-description__content">
          <p className="studio-description__text">
            {props.statement.split(/(?<=\.)\s/).map((sentence) => (
              <span key={sentence}>{sentence} </span>
            ))}
          </p>
        </div>
      </section>
      <section className="home-section home-about surface-white" data-surface-layer="silk" data-scroll-buffer="0.7" data-orb-reveal="" data-bend="0" id="about" data-scroll-next="" {...wa('about')}>
        {props.children ? (
          <div className="about__pin about__pin--stage" data-scroll-tail="0.6">
            <Label n={1}>{props.label}</Label>
            <h2 className="home-section__heading">{props.label}</h2>
            {props.children}
          </div>
        ) : (
        <div className="about__pin" data-bend-copy="" data-scroll-tail="0.6">
          <Label n={1}>{props.label}</Label>
          <h2 className="home-section__heading about__heading">
            <span className="about__line">{props.line1}</span> <span className="about__line about__line--end">{props.line2}</span>
          </h2>
          <div className="about__intro">
            <div className="home-section__copy about__copy" data-reveal="none">
              {props.copy?.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </div>
        )}
      </section>
    </>
  );
}

/** Yatay akan adımlar (anasayfadaki Süreç bölümü). */
export function Steps({ n, id, label, heading, note, items }: {
  n: number;
  id: string;
  label: string;
  heading: string;
  note?: string;
  items: { key: string; title: string; time?: string; text?: string; chips?: string[] }[];
}) {
  return (
    <section className="home-section home-industries inner-steps" data-scroll-buffer="0.7" id={id} aria-labelledby={`${id}-heading`}>
      <div className="about-steps">
        <div className="about-steps__pin">
          <Label n={n}>{label}</Label>
          <div className="about-steps__bar">
            <h2 className="home-section__heading about-steps__label" id={`${id}-heading`}>{heading}</h2>
            <span className="about-steps__rail" data-reveal="fade" aria-hidden="true"><span></span></span>
            <div className="about-steps__counter" aria-hidden="true"></div>
          </div>
          {note ? <p className="about-steps__note">{note}</p> : null}
          <ul className="about-steps__track">
            {items.map((item) => (
              <li key={item.key} className="about-step" data-focus-stop="" data-reveal="row">
                <div className="about-step__body">
                  {item.time ? <p className="about-step__time">{item.time}</p> : null}
                  <h3 className="about-step__title">{item.title}</h3>
                  {item.text ? <p className="inner-step__text">{item.text}</p> : null}
                  {item.chips ? (
                    <p className="about-step__clients">
                      {item.chips.map((chip) => <span key={chip}>{chip} </span>)}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Sayfanın son cümlesi ve tek eylem. */
export async function Closing({ text }: { text: string }) {
  const [home, t] = await Promise.all([getTranslations('homeV2'), getTranslations('v2Inner')]);
  return (
    <section className="home-section inner-closing" id="next">
      <h2 className="home-section__heading" data-reveal="fade">{text}</h2>
      <a href={waLink(home('wa.default.message'))} className="btn-white btn-glass" target="_blank" rel="noopener">{t('write')}</a>
    </section>
  );
}

/** Carousel: projeler tablosundaki işler; `after` verilirse o projeden sonraki sırayla. */
export async function carouselItems(locale: Locale, after?: string): Promise<CarouselProject[]> {
  const works = await getTranslations('works');
  const listed = PROJECT_LIST_WORKS.filter((w) => w.previews?.desktop);
  const at = listed.findIndex((w) => w.slug === after);
  return [...listed.slice(at + 1), ...listed.slice(0, Math.max(0, at))].map((w) => ({
    slug: w.slug,
    title: works(`${w.slug}.title`),
    meta: `${works(`${w.slug}.kind`)} · ${w.year}`,
    image: w.previews!.desktop!,
    href: projectHref(locale, w.slug),
  }));
}
