import { Fragment } from 'react';
import { getTranslations } from 'next-intl/server';
import { SERVICES, WORKS } from '@/lib/data';
import { SECTORS } from '@/lib/sectors';
import { routing } from '@/i18n/routing';

// /v2 prototipi: taslağın (piton-v2/solv) ana sayfa bölümleri. Sınıf adları, data-* öznitelikleri ve sıra taslakla aynı
// kalmalı: runtime (./runtime) bölümleri seçiciyle bulur. Metinler messages -> homeV2; hizmet/proje/süreç başlıkları
// mevcut servicesList, works ve processScene anahtarlarından gelir (çoğaltılmaz).

const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export async function Hero() {
  const t = await getTranslations('homeV2');
  return (
    <section className="hero hero--statement" id="hero" data-autoscroll-wait="" data-autoscroll-invite="" data-orb="" data-orb-range="4.3" data-autoscroll-exit="match" data-insight-name={t('hero.insight')}>
      <h1 className="visually-hidden">{t('hero.h1')}</h1>
      <div className="hero__content">
        <span className="hero__location">{t('hero.location')}</span>
        <p className="hero__title">{t('hero.title')}</p>
      </div>
    </section>
  );
}

export async function StudioDescription() {
  const t = await getTranslations('homeV2.studio');
  return (
    <section className="studio-description" id="studio-description" data-autoscroll-stop="3.4" data-autoscroll-hold="1.4" data-scroll-next="" data-scroll-position="middle" data-background-waves="off" data-insight-name={t('insight')}>
      <div className="studio-description__content">
        <p className="studio-description__text">{t('text')}</p>
      </div>
    </section>
  );
}

export async function About() {
  const t = await getTranslations('homeV2.about');
  return (
    <section className="home-section home-about surface-white" data-surface-layer="silk" data-scroll-buffer="0.7" data-orb-reveal="" data-bend="0" id="about" data-insight-name={t('label')} data-autoscroll-stop="2.8" data-autoscroll-ease="steady" data-autoscroll-pace="0.8" data-scroll-next="">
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
        </div>
      </div>
    </section>
  );
}

/** Taslaktaki beş hizmet: SERVICES içinden; başlık, açıklama ve etiketler `servicesList.<slug>` altından. */
const HOME_SERVICES: ReadonlyArray<{ slug: string; stop: string; ease: string; hold?: string }> = [
  { slug: 'ai-integration', stop: '3.3', ease: 'cinematic', hold: '2' },
  { slug: 'web-design', stop: '2', ease: 'linear' },
  { slug: 'web-app', stop: '2', ease: 'linear' },
  { slug: 'mobile-app', stop: '2', ease: 'linear' },
  { slug: 'ecommerce', stop: '2', ease: 'linear', hold: '2' },
];

export async function Services() {
  const t = await getTranslations('homeV2.services');
  const list = await getTranslations('servicesList');
  const known = new Set(SERVICES.map((service) => service.slug));
  const rows = HOME_SERVICES.filter((row) => known.has(row.slug));
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <section className="home-section home-services" data-scroll-buffer="0.7" id="services" data-insight-name={t('insight')} data-autoscroll-pace="1">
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
          <div className="services__counter">
            <span className="services__digits">
              {rows.map((_, i) => (
                <span key={i}>{pad(i + 1)}</span>
              ))}
            </span>
            <span className="services__total">/{pad(rows.length)}</span>
          </div>
          <div className="services__ticks">
            {rows.map((_, i) => (
              <span key={i}></span>
            ))}
          </div>
        </aside>
        <ol className="services__list">
          {rows.map((row, i) => (
            <li key={row.slug} className="service" data-autoscroll-stop={row.stop} data-autoscroll-ease={row.ease} data-autoscroll-hold={row.hold} data-reveal="row" data-insight="">
              <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
              <h3 className="service__title">{list(`${row.slug}.title`)}</h3>
              <div className="service__body">
                <p className="service__text">{list(`${row.slug}.desc`)}</p>
                <ul className="service__tags">
                  {(list.raw(`${row.slug}.items`) as string[]).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Taslaktaki üç proje paneli. `scene`: runtime'daki showcase tuvali (visuals/product/showcase.ts) sahne adı. */
const HOME_PRODUCTS: ReadonlyArray<{ slug: string; scene: string; id: string; status: string; link: string; stop: string; first?: boolean }> = [
  { slug: 'nexos-investment', scene: 'nexos', id: 'nexos', status: 'nexos', link: 'contact', stop: '0.8', first: true },
  { slug: 'ambalaj-cini', scene: 'ambalaj', id: 'ambalaj', status: 'ambalaj', link: 'site', stop: '3' },
  { slug: 'velair-experience', scene: 'velair', id: 'velair', status: 'velair', link: 'experience', stop: '3' },
];

export async function Products() {
  const t = await getTranslations('homeV2.products');
  const works = await getTranslations('works');
  return (
    <section className="home-section home-products" data-scroll-buffer="0.7" id="products" data-insight-name={t('label')} data-autoscroll-stop="1.3" data-autoscroll-hold="0" data-autoscroll-exit="match" data-autoscroll-pace="0.7" data-speed-say={t('speedSay')}>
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
            const linkLabel = t(`link.${product.link}`);
            const external = product.link !== 'contact' && work.url;
            return (
              <article key={product.id} aria-labelledby={`product-${product.id}-name`} className="product-panel surface-white" data-surface-layer="silk" data-bend="0.035" data-focus-stop="" data-insight="" data-autoscroll-stop={product.stop} data-autoscroll-hold="1" data-autoscroll-exit="match">
                <div className="product-panel__head" data-bend-copy="">
                  <h3 className="product-panel__name" id={`product-${product.id}-name`}>{works(`${product.slug}.title`)}</h3>
                  <span className="product-panel__status"><span lang="en">{t(`status.${product.status}`, { year: work.year })}</span></span>
                  <span className="product-panel__rule" aria-hidden="true"></span>
                </div>
                <div className="product-panel__body">
                  <div className="product-panel__info" data-bend-copy="">
                    <p id={`product-${product.id}-text`} className="product-panel__text">{works(`${product.slug}.summary`)}</p>
                    <a
                      href={external ? work.url : '#footer'}
                      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                      id={`product-${product.id}-link`}
                      className="text-link"
                      data-reveal="triangles"
                      data-triangle-button=""
                      aria-describedby={`product-${product.id}-text`}
                    >
                      {linkLabel}{' '}
                      {ARROW}
                    </a>
                  </div>
                  <canvas className="product-panel__media" data-follows-link={`product-${product.id}-link`} data-tooltip-title={linkLabel} data-visual="showcase" data-scene={product.scene} data-layout="banner" aria-hidden="true"></canvas>
                </div>
              </article>
            );
          })}
        </div>
      </div>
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
  return (
    <section className="home-section home-industries" data-scroll-buffer="0.7" id="industries" data-insight-name={t('label')} data-autoscroll-stop="3.3" data-autoscroll-pace="0.75" aria-labelledby="industries-heading">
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
          <p className="about-steps__note">{t('note')}</p>
          <ul className="about-steps__track">
            {STEP_STOPS.map((step, i) => (
              <li key={i} className="about-step" data-focus-stop="" data-reveal="row" data-insight="" data-autoscroll-stop={step.stop} data-autoscroll-hold="0.6">
                <div className="about-step__body">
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

export async function Founder() {
  const t = await getTranslations('homeV2.numbers');
  return (
    <section className="home-section founder" id="about-content" data-insight-name={t('insight')} data-autoscroll-pace="0.8" data-emblem="founder">
      <p className="section-label">
        <span>05</span>
        {t('label')}
      </p>
      <div className="founder__stage" data-scroll-buffer="0.7" data-land="0.75" data-autoscroll-stop="6" data-autoscroll-ease="linear" data-autoscroll-exit="match">
        <div className="founder__pin">
          <figure className="founder__portrait" data-tickle-say={t('tickle')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/v2/images/mark_portrait.webp" data-clay="/v2/images/mark_portrait_clay.webp" alt={t('portraitAlt')} width={1200} height={1680} loading="lazy" />
          </figure>
          <h2 className="home-section__heading founder__name" data-reveal="none">
            <span className="founder__first">{WORKS.length}</span>
            {' '}
            <span className="founder__last">{t('unit')}</span>
          </h2>
        </div>
      </div>
      <div className="founder__story">
        <div className="founder__story-pin" data-autoscroll-stop="2.4" data-autoscroll-exit="match">
          <span className="founder__aside" data-reveal="fade">{t('aside')}</span>
          <p className="founder__statement" data-autoscroll-stop="10" data-autoscroll-ease="linear" data-autoscroll-hold="0">
            {t('statement', { projects: WORKS.length, services: SERVICES.length, sectors: SECTORS.length, languages: routing.locales.length })}
          </p>
        </div>
      </div>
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
