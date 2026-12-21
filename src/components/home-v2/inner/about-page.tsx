import type { CSSProperties } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { AREA_KEYS, STUDIO, TIMELINE, worksInArea } from '@/lib/studio-stats';
import { projectHref } from '../sections';
import { Closing, InnerShell, Label, Opening, pad } from './shell';
import AboutMotion from './about-motion';
import { AboutChart, AboutWall } from './about-hero';
import { AboutIcon, AREA_ICONS, VALUE_ICONS } from './about-icons';
import './about.css';

/** Müşteri adları özel isim: çevrilmez. */
const CLIENTS = ['Velis LTD', 'BT Elevator', 'Gel Gez Gör', 'Nexos Investment', 'Ambalaj Cini', 'ISUZU Bursa', 'Alert Mühendislik'];
const NUMBERS = ['projects', 'disciplines', 'years', 'clients'] as const;
/** Yıl satırında gösterilen ekran görüntüsü sayısı. */
const SHOTS = 3;
const ARROW = '→';

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const [t, about, sections, works, areas] = await Promise.all([
    getTranslations('v2Inner.about'),
    getTranslations('about'),
    getTranslations('aboutSections'),
    getTranslations('works'),
    getTranslations('areas'),
  ]);
  const values = sections.raw('values.items') as { title: string; desc: string }[];
  const years = [...TIMELINE].reverse().map(({ year, count }) => {
    const shots = PROJECT_LIST_WORKS.filter((w) => Number(w.year) === year && w.previews?.desktop).slice(0, SHOTS);
    return {
      year,
      count,
      note: sections(`timeline.notes.${year}`),
      shots: shots.map((w) => ({ slug: w.slug, title: works(`${w.slug}.title`), href: projectHref(locale, w.slug) })),
    };
  });

  return (
    <InnerShell page="about">
      <Opening location="" title="" statement="" label={t('title')} direct dark>
        <AboutWall />
        <div className="inner-about-open">
          <p className="inner-about-open__lede" data-arrive="">
            {t('line1')} <span>{t('line2')}</span>
          </p>
          <AboutChart label={t('chart')} />
          <div className="inner-about-open__copy" data-arrive="">
            <p>{about('desc')}</p>
            <p>{sections('story.p1')}</p>
          </div>
        </div>
        <dl className="inner-about-numbers">
          {NUMBERS.map((key) => (
            <div key={key} data-arrive="">
              <dt>{sections(`numbers.${key}.label`)}</dt>
              <dd data-count={STUDIO[key]}>{STUDIO[key]}</dd>
            </div>
          ))}
        </dl>
      </Opening>

      <section className="home-section inner-about-years" id="years" data-nav-compact="" aria-labelledby="years-heading">
        <Label n={2}>{t('years')}</Label>
        <h2 className="home-section__heading" id="years-heading">{t('yearsTitle')}</h2>
        <ol className="inner-about-years__list">
          {years.map((y) => (
            <li key={y.year} className="inner-about-year" data-reveal="row">
              <span className="inner-about-year__num">{y.year}</span>
              <div className="inner-about-year__body">
                <p className="inner-about-year__count">{sections('timeline.projectCount', { count: y.count })}</p>
                <p className="inner-about-year__note">{y.note}</p>
              </div>
              <ul className="inner-about-year__shots">
                {y.shots.map((s) => (
                  <li key={s.slug}>
                    <a href={s.href}>
                      <span className="inner-about-year__frame">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/v2/images/river/${s.slug}.webp`} alt="" loading="lazy" decoding="async" width={960} height={540} data-reveal="image" />
                      </span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <a href={getPathname({ locale, href: '/projects' })} className="text-link inner-about-years__all" data-reveal="fade">
          {t('all')} {ARROW}
        </a>
      </section>

      <section className="home-section surface-white inner-about-areas" data-surface-shader="silk" data-nav-compact="" id="areas">
        <Label n={3}>{t('areas')}</Label>
        <h2 className="home-section__heading">{t('areasTitle')}</h2>
        <ul className="inner-about-areas__grid">
          {AREA_KEYS.map((key) => {
            const count = worksInArea(key).length;
            return (
            <li key={key} data-reveal="row">
              <div className="inner-about-areas__top">
                <span className="inner-about-areas__count">
                  <span data-count={count} style={{ '--digits': String(count).length } as CSSProperties}>{count}</span>
                  <small>{t('areaUnit')}</small>
                </span>
                <AboutIcon icon={AREA_ICONS[key]} />
              </div>
              <h3>{areas(`${key}.label`)}</h3>
              <p>{areas(`${key}.desc`)}</p>
            </li>
            );
          })}
        </ul>
      </section>

      <section className="home-section inner-about-promises" data-nav-compact="" id="values">
        <Label n={4}>{t('values')}</Label>
        <h2 className="home-section__heading">
          {t('valuesTitle1')} <span>{t('valuesTitle2')}</span>
        </h2>
        <ol className="inner-about-promises__list">
          {values.map((value, i) => (
            <li key={value.title} data-reveal="row">
              <span className="inner-about-promises__num">{pad(i + 1)}</span>
              {VALUE_ICONS[i] ? <AboutIcon icon={VALUE_ICONS[i]} /> : null}
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-section surface-white inner-about-where" data-surface-shader="silk" data-nav-compact="" id="where">
        <Label n={5}>{t('where')}</Label>
        <h2 className="home-section__heading">{t('whereTitle')}</h2>
        <div className="inner-about-where__grid">
          <p className="inner-about-where__text" data-reveal="fade">{t('whereText')}</p>
          <div className="inner-about-where__clients">
            <p className="inner-about-where__eyebrow" data-reveal="fade">{t('clients')}</p>
            <p className="inner-about-where__names">
              {CLIENTS.map((name) => <span key={name} data-reveal="row">{name}</span>)}
              <span data-reveal="row">{t('clientsMore', { count: STUDIO.clients - CLIENTS.length })}</span>
            </p>
          </div>
        </div>
      </section>

      <Closing text={sections('cta.title')} />
      <AboutMotion />
    </InnerShell>
  );
}
