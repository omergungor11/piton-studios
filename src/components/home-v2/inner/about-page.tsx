import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { WORKS } from '@/lib/data';
import { AREA_KEYS, STUDIO, TIMELINE } from '@/lib/studio-stats';
import { Person } from '../sections';
import ProjectCarousel from '../project-carousel';
import { InnerShell, Label, Opening, Steps, carouselItems, pad } from './shell';

/** Müşteri adları özel isim: çevrilmez. */
const CLIENTS = ['Velis LTD', 'BT Elevator', 'Gel Gez Gör', 'Nexos Investment', 'Ambalaj Cini', 'ISUZU Bursa', 'Alert Mühendislik', 'Aydin Transfer'];
const NUMBERS = ['projects', 'disciplines', 'years', 'clients'] as const;
/** Yıl başına gösterilen iş sayısı; kalanı sayı olarak yazılır. */
const PER_YEAR = 5;

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const [t, about, sections, works, areas, all] = await Promise.all([
    getTranslations('v2Inner.about'),
    getTranslations('about'),
    getTranslations('aboutSections'),
    getTranslations('works'),
    getTranslations('areas'),
    getTranslations('v2Inner'),
  ]);
  const values = sections.raw('values.items') as { title: string; desc: string }[];
  const years = TIMELINE.map(({ year }) => {
    const inYear = WORKS.filter((w) => Number(w.year) === year);
    const named = inYear.slice(0, PER_YEAR).map((w) => works(`${w.slug}.title`));
    const rest = inYear.length - named.length;
    return { key: String(year), title: String(year), text: sections(`timeline.notes.${year}`), chips: rest > 0 ? [...named, t('more', { count: rest })] : named };
  });

  return (
    <InnerShell page="about">
      <Opening
        location={t('location')}
        title={(about.raw('heading') as string).replace('{accent}', about('headingAccent'))}
        statement={t('statement')}
        label={t('open')}
        line1={t('line1')}
        line2={t('line2')}
        copy={[about('desc'), sections('story.p1')]}
      />

      <section className="home-section home-services" data-scroll-buffer="0.7" id="services" data-nav-compact="">
        <Label n={2}>{t('values')}</Label>
        <div className="services__head">
          <h2 className="home-section__heading">
            {t('valuesTitle1')}<br /><span>{t('valuesTitle2')}</span>
          </h2>
        </div>
        <div className="services">
          <aside className="services__aside" aria-hidden="true">
            <div className="services__counter">
              <span className="services__digits">{values.map((_, i) => <span key={i}>{pad(i + 1)}</span>)}</span>
              <span className="services__total">/{pad(values.length)}</span>
            </div>
          </aside>
          <ol className="services__list">
            {values.map((value, i) => (
              <li key={value.title} className="service" data-reveal="row">
                <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="service__title">{value.title}</h3>
                <div className="service__body"><p className="service__text">{value.desc}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Steps n={3} id="years" label={t('years')} heading={t('yearsTitle')} note={t('yearsNote')} items={years} />

      <section className="home-section surface-white inner-areas" data-surface-shader="silk" data-nav-compact="" id="areas">
        <Label n={4}>{t('areas')}</Label>
        <h2 className="home-section__heading">{t('areasTitle')}</h2>
        <ul className="inner-areas__list">
          {AREA_KEYS.map((key) => (
            <li key={key}>
              <h3>{areas(`${key}.label`)}</h3>
              <p>{areas(`${key}.desc`)}</p>
            </li>
          ))}
        </ul>
        <dl className="inner-areas__numbers">
          {NUMBERS.map((key) => (
            <div key={key}>
              <dt>{sections(`numbers.${key}.label`)}</dt>
              <dd>{STUDIO[key]}</dd>
            </div>
          ))}
        </dl>
        <p className="inner-areas__clients"><span>{t('clients')}</span> {CLIENTS.join(', ')}</p>
      </section>

      <Person n={5} />

      <section className="home-section project-more" id="next" data-nav-compact="">
        <Label n={6}>{t('selection')}</Label>
        <ProjectCarousel items={await carouselItems(locale)} allHref={getPathname({ locale, href: '/projects' })} allLabel={all('all')} />
      </section>
    </InnerShell>
  );
}
