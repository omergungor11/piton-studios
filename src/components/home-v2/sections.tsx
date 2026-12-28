import { Fragment, type ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { WHATSAPP_URL } from '@/components/v2/contact';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { SITE } from '@/lib/site';
import { SERVICES, WORKS } from '@/lib/data';
import { SECTORS } from '@/lib/sectors';
import { routing } from '@/i18n/routing';
import ProcessIcon from './process-icon';
import ProjectRiver from './project-river';
import ServiceScene from './service-scene';

// /v2 prototipi: taslağın (piton-v2/solv) ana sayfa bölümleri. Sınıf adları, data-* öznitelikleri ve sıra taslakla aynı
// kalmalı: runtime (./runtime) bölümleri seçiciyle bulur. Metinler messages -> homeV2; hizmet/proje/süreç başlıkları
// mevcut servicesList, works ve processScene anahtarlarından gelir (çoğaltılmaz).

export const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

type WaKey = 'default' | 'about' | 'services' | 'service' | 'project' | 'process' | 'projects' | 'person';

/** Ekrandaki öğenin WhatsApp konusu ve hazır mesajı; alt çerçevedeki düğme okur (runtime/chrome/section-whatsapp.ts). */
export async function waProps() {
  const t = await getTranslations('homeV2.wa');
  return (key: WaKey, title = '') => ({ 'data-wa': t(`${key}.topic`, { title }), 'data-wa-message': t(`${key}.message`, { title }) });
}
export const waLink = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

export const projectHref = (locale: Locale, slug: string) => getPathname({ locale, href: { pathname: '/projects/[slug]', params: { slug } } });

/** Kürenin içinde akan ekran görüntüsü duvarı (runtime/gl/scene.ts → loadOrbWall), anasayfada.
 * Döşemeler 384×240; yeni proje görselinden sonra `python3 scripts/make-orb-tiles.py`. */
export const ORB_WALL = PROJECT_LIST_WORKS.filter((w) => w.previews?.desktop)
  .slice(0, 24)
  .map((w) => `/v2/images/river/orb/${w.slug}.webp`)
  .join(',');

export async function Hero() {
  const wa = await waProps();
  const t = await getTranslations('homeV2');
  return (
    <section className="hero hero--statement" id="hero" data-autoscroll-wait="" data-autoscroll-invite="" data-orb="" data-orb-range="2.8" data-orb-start="2.6" data-orb-lift="0.19" data-orb-project={ORB_WALL} data-autoscroll-exit="match" data-insight-name={t('hero.insight')} {...wa('default')}>
      <div className="hero__content">
        <span className="hero__location">{t('hero.location')}</span>
        <div className="hero__lead">
          <h1 className="hero__title">{t('hero.title')}</h1>
          <div className="hero__actions">
            <a href={waLink(t('wa.default.message'))} className="btn-white btn-glass" target="_blank" rel="noopener">{t('hero.write')}</a>
            <button type="button" className="btn-white btn-glass btn-glass--quiet" data-tour-replay="">{t('hero.tour')}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function StudioDescription() {
  const t = await getTranslations('homeV2.studio');
  return (
    <section className="studio-description" id="studio-description" data-autoscroll-stop="3.4" data-autoscroll-hold="1.4" data-scroll-next="" data-scroll-position="middle" data-background-waves="off" data-insight-name={t('insight')}>
      <div className="studio-description__content">
        <p className="studio-description__text">
          {t('text').split(/(?<=\.)\s/).map((sentence) => (
            <span key={sentence}>{sentence} </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export async function About() {
  const t = await getTranslations('homeV2.about');
  const locale = (await getLocale()) as Locale;
  const place = (slug: string) => {
    const Place = (chunks: ReactNode) => <a href={getPathname({ locale, href: { pathname: '/locations/[slug]', params: { slug } } })}>{chunks}</a>;
    return Place;
  };
  const wa = await waProps();
  return (
    <section className="home-section home-about surface-white" data-surface-layer="silk" data-scroll-buffer="0.7" data-orb-reveal="" data-bend="0" id="about" data-insight-name={t('label')} data-autoscroll-stop="2.8" data-autoscroll-ease="steady" data-autoscroll-pace="0.8" data-scroll-next="" {...wa('about')}>
      <div className="about__pin" data-bend-copy="" data-scroll-tail="0.6">
        <p className="section-label">
          <span>01</span>
          {t('label')}
        </p>
        <h2 className="home-section__heading about__heading">
          <span className="about__line">{t('line1')}</span>
          {' '}
          <span className="about__line about__line--end">{t('line2')}</span>
        </h2>
        <div className="about__intro">
          <div className="home-section__copy about__copy" data-reveal="none">
            <p data-autoscroll-stop="4" data-autoscroll-ease="linear">{t('copy')}</p>
          </div>
          {/* `.about__copy` dışında: runtime oradaki paragrafı kelimelere böler, linkler kaybolur. */}
          <p className="about__region" data-reveal="fade">
            {t.rich('region', { cyprus: place('kktc'), nicosia: place('lefkosa'), istanbul: place('istanbul') })}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Öne çıkan beş hizmet, yerel işletmenin arama sırasıyla. `price`: pricingPage içindeki bant anahtarı. */
const HOME_SERVICES: ReadonlyArray<{ slug: string; price: string; stop: string; ease: string; hold?: string }> = [
  { slug: 'web-design', price: 'packages.corporate', stop: '3.3', ease: 'cinematic', hold: '2' },
  { slug: 'ecommerce', price: 'packages.ecommerce', stop: '2', ease: 'linear' },
  { slug: 'web-app', price: 'packages.webapp', stop: '2', ease: 'linear' },
  { slug: 'mobile-app', price: 'packages.mobile', stop: '2', ease: 'linear' },
  { slug: 'ai-integration', price: 'ai', stop: '2', ease: 'linear', hold: '2' },
];

export async function Services() {
  const t = await getTranslations('homeV2.services');
  const list = await getTranslations('servicesList');
  const pricing = await getTranslations('pricingPage');
  const locale = (await getLocale()) as Locale;
  const wa = await waProps();
  const known = new Set(SERVICES.map((service) => service.slug));
  const rows = HOME_SERVICES.filter((row) => known.has(row.slug));
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <section className="home-section home-services" data-scroll-buffer="0.7" id="services" data-insight-name={t('insight')} data-autoscroll-pace="1" data-nav-compact="" {...wa('services')}>
      <p className="section-label">
        <span>02</span>
        {t('label')}
      </p>
      <div className="services__head">
        <h2 className="home-section__heading">
          {t('h1')}
          <br />
          {t('h2')}
          <br />
          <span>{t('h3')}</span>
        </h2>
        <p className="services__intro" data-reveal="fade">{t('intro', { count: SERVICES.length })}</p>
      </div>
      <div className="services">
        <aside className="services__aside" aria-hidden="true">
          <div className="services__counter services__scenes">
            <span className="services__digits">
              {rows.map((row) => (
                <span key={row.slug}>
                  <ServiceScene slug={row.slug} />
                </span>
              ))}
            </span>
          </div>
        </aside>
        <ol className="services__list">
          {rows.map((row, i) => (
            <li key={row.slug} className="service" data-autoscroll-stop={row.stop} data-autoscroll-ease={row.ease} data-autoscroll-hold={row.hold} data-reveal="row" data-insight="" {...wa('service', list(`${row.slug}.title`))}>
              <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="service__title">{list(`${row.slug}.title`)}</h3>
              <div className="service__body">
                <p className="service__text">{list(`${row.slug}.desc`)}</p>
                <ul className="service__tags">
                  {(list.raw(`${row.slug}.items`) as string[]).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="service__price">
                  <span>{t('price')}</span> {pricing(`${row.price}.price`)}
                </p>
                <a href={getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug: row.slug } } })} className="btn-white btn-glass btn-glass--quiet service__more">
                  {t('detail', { service: list(`${row.slug}.title`) })}
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="services__foot">
        <a href={getPathname({ locale, href: '/services' })} className="btn-white btn-glass">
          {t('all')} <span>{SERVICES.length}</span>
        </a>
      </div>
    </section>
  );
}

/** Taslaktaki üç proje paneli. `scene`: runtime'daki showcase tuvali (visuals/product/showcase.ts) sahne adı. */
const HOME_PRODUCTS: ReadonlyArray<{ slug: string; scene: string; id: string; status: string; stop: string; first?: boolean }> = [
  { slug: 'nexos-investment', scene: 'nexos', id: 'nexos', status: 'nexos', stop: '0.8', first: true },
  { slug: 'ambalaj-cini', scene: 'ambalaj', id: 'ambalaj', status: 'ambalaj', stop: '3' },
  { slug: 'horizonte', scene: 'horizonte', id: 'horizonte', status: 'horizonte', stop: '3' },
];

export async function Products() {
  const t = await getTranslations('homeV2.products');
  const works = await getTranslations('works');
  const cloud = await getTranslations('projectCloud');
  const locale = (await getLocale()) as Locale;
  const wa = await waProps();
  return (
    <section className="home-section home-products" data-scroll-buffer="0.7" id="products" data-insight-name={t('label')} data-autoscroll-stop="1.3" data-autoscroll-hold="0" data-autoscroll-exit="match" data-autoscroll-pace="0.7" data-speed-say={t('speedSay')} {...wa('projects')}>
      <div className="products__intro">
        <p className="section-label">
          <span>03</span>
          {t('label')}
        </p>
        <h2 className="home-section__heading">
          <span>{t('heading')}</span>
        </h2>
      </div>
      <div className="product-stack">
        <div className="product-stage" data-nav-compact="">
          {HOME_PRODUCTS.map((product) => {
            const work = WORKS.find((w) => w.slug === product.slug);
            if (!work) return null;
            const linkLabel = t('link.project');
            return (
              <article key={product.id} aria-labelledby={`product-${product.id}-name`} className="product-panel surface-white" data-surface-layer="silk" data-bend="0.035" data-focus-stop="" data-insight="" data-autoscroll-stop={product.stop} data-autoscroll-hold="1" data-autoscroll-exit="match" {...wa('project', works(`${product.slug}.title`))}>
                <div className="product-panel__head" data-bend-copy="">
                  <h3 className="product-panel__name" id={`product-${product.id}-name`}>{works(`${product.slug}.title`)}</h3>
                  <span className="product-panel__status"><span>{t(`status.${product.status}`, { year: work.year })}</span></span>
                  <span className="product-panel__rule" aria-hidden="true"></span>
                </div>
                <div className="product-panel__body">
                  <div className="product-panel__info" data-bend-copy="">
                    <p id={`product-${product.id}-text`} className="product-panel__text">{works(`${product.slug}.summary`)}</p>
                    <div className="product-panel__links">
                      <a
                        href={projectHref(locale, product.slug)}
                        id={`product-${product.id}-link`}
                        className="text-link"
                        data-reveal="triangles"
                        data-triangle-button=""
                        aria-describedby={`product-${product.id}-text`}
                      >
                        {linkLabel}{' '}
                        {ARROW}
                      </a>
                      {work.url ? (
                        <a href={work.url} target="_blank" rel="noopener" className="text-link product-panel__site" data-reveal="none" aria-describedby={`product-${product.id}-name`}>
                          {t('link.site')}
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <canvas className="product-panel__media" data-follows-link={`product-${product.id}-link`} data-tooltip-title={linkLabel} data-visual="showcase" data-scene={product.scene} data-layout="banner" aria-hidden="true"></canvas>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <p className="products__all">
        <a href={getPathname({ locale, href: '/projects' })} className="btn-white btn-glass">
          {cloud('allProjects')} <span>{PROJECT_LIST_WORKS.length}</span>
        </a>
      </p>
    </section>
  );
}

const STEP_STOPS: ReadonlyArray<{ chips: string[]; stop?: string }> = [
  { chips: ['a', 'b'] },
  { chips: ['a', 'b'], stop: '1.8' },
  { chips: ['a', 'b'], stop: '1.8' },
  { chips: ['a', 'b'], stop: '1.8' },
  { chips: ['a', 'b'], stop: '1.8' },
  { chips: ['a', 'b', 'c'], stop: '1.8' },
];

export async function Industries() {
  const t = await getTranslations('homeV2.process');
  const steps = await getTranslations('processScene.steps');
  const wa = await waProps();
  const locale = (await getLocale()) as Locale;
  return (
    <section className="home-section home-industries" data-scroll-buffer="0.7" id="industries" data-insight-name={t('label')} data-autoscroll-stop="3.3" data-autoscroll-pace="0.75" aria-labelledby="industries-heading" {...wa('process')}>
      <div className="about-steps">
        <div className="about-steps__pin">
          <p className="section-label">
            <span>04</span>
            {t('label')}
          </p>
          <div className="about-steps__bar">
            <h2 className="home-section__heading about-steps__label" id="industries-heading">{t('heading')}</h2>
            <span className="about-steps__rail" data-reveal="fade" aria-hidden="true">
              <span></span>
            </span>
            <div className="about-steps__counter" aria-hidden="true"></div>
          </div>
          <p className="about-steps__note">
            {t('note')}{' '}
            <a href={getPathname({ locale, href: '/process' })} className="text-link">{t('more')} {ARROW}</a>
          </p>
          <ul className="about-steps__track">
            {STEP_STOPS.map((step, i) => (
              <li key={i} className="about-step" data-focus-stop="" data-reveal="row" data-insight="" data-autoscroll-stop={step.stop} data-autoscroll-hold="0.6">
                <div className="about-step__body">
                  <ProcessIcon step={i} />
                  <p className="about-step__time">{t(`durations.${i + 1}`)}</p>
                  <h3 className="about-step__title">{steps(`${i + 1}.title`)}</h3>
                  <p className="about-step__clients">
                    {step.chips.map((chip, j) => (
                      <Fragment key={chip}>
                        {j > 0 ? ' ' : null}
                        <span>{t(`chips.${i + 1}.${chip}`)}</span>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </li>
            ))}
            <li className="about-step about-step--cta" data-focus-stop="" data-reveal="row" data-autoscroll-stop="1.8" data-autoscroll-hold="0.6">
              <p className="about-step__prompt" data-reveal="row">{t('prompt')}</p>
              {' '}
              <a href="#footer" className="about-step__cta" data-reveal="triangles" data-triangle-button="" data-magnetic="" data-tooltip-title={(await getTranslations('homeV2.header'))('bookTip')}>
                {t('cta1')}{' '}
                <span>{t('cta2')}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Proje nehri: ekran görüntüsü olan ve projeler tablosunda görünen işler akar. */
export async function River() {
  const t = await getTranslations('homeV2.numbers');
  const works = await getTranslations('works');
  const locale = (await getLocale()) as Locale;
  const wa = await waProps();
  const items = PROJECT_LIST_WORKS.filter((w) => w.previews?.desktop).map((w) => ({
    slug: w.slug,
    title: works(`${w.slug}.title`),
    kind: works(`${w.slug}.kind`),
    href: projectHref(locale, w.slug),
  }));
  return (
    <section className="home-section river" id="about-content" data-insight-name={t('insight')} data-autoscroll-pace="0.8" data-autoscroll-stop="5" data-autoscroll-ease="linear" data-nav-compact="" {...wa('projects')}>
      <p className="section-label">
        <span>05</span>
        {t('label')}
      </p>
      <h2 className="home-section__heading river__title">
        {WORKS.length} {t('unit')}
      </h2>
      <ProjectRiver items={items} />
      <div className="river__foot">
        <p className="river__statement" data-reveal="fade">
          {t('statement', { projects: WORKS.length, listed: PROJECT_LIST_WORKS.length, services: SERVICES.length, sectors: SECTORS.length, languages: routing.locales.length })}
        </p>
        <a href={getPathname({ locale, href: '/projects' })} className="text-link" data-reveal="triangles" data-triangle-button="">
          {t('all')} {ARROW}
        </a>
      </div>
    </section>
  );
}

/** Muhatap: kodla üretilen 3B büst (runtime/visuals/persona.ts) ve tek cümle. */
export async function Person({ n = 6 }: { n?: number }) {
  const t = await getTranslations('homeV2.person');
  const home = await getTranslations('homeV2');
  const wa = await waProps();
  return (
    <section className="home-section persona" id="person" data-insight-name={t('label')} data-autoscroll-pace="0.8" data-autoscroll-stop="3" {...wa('person')}>
      <p className="section-label">
        <span>{String(n).padStart(2, '0')}</span>
        {t('label')}
      </p>
      <div className="persona__copy">
        <h2 className="home-section__heading persona__statement">{t('statement')}</h2>
        <div className="persona__sign" data-reveal="fade">
          <p className="persona__name">{t('name')}</p>
          <p>{t('note')}</p>
        </div>
        <div className="persona__actions">
          <a href={waLink(home('wa.person.message'))} className="btn-white btn-glass" target="_blank" rel="noopener">{home('hero.write')}</a>
          <a href={`mailto:${SITE.email}`} className="btn-white btn-glass btn-glass--quiet">{t('mail')}</a>
        </div>
      </div>
      <div className="persona__figure" role="img" aria-label={t('figure')}></div>
    </section>
  );
}

export function PreFooterSpacer() {
  return (
    <section className="pre-footer-spacer" id="pre-footer-spacer" data-autoscroll-pace="1.6">
      <div className="pre-footer-spacer__content"></div>
    </section>
  );
}
