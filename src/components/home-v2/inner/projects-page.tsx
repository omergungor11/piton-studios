import { getPathname } from '@/i18n/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { AREA_KEYS, isInArea } from '@/lib/studio-stats';
import { ARROW, projectHref, waProps } from '../sections';
import ProjectGallery from './project-gallery';
import ProjectIndex, { type IndexRow } from './project-index';
import { Closing, InnerShell, Label, Opening } from './shell';

export default async function ProjectsPage() {
  const locale = (await getLocale()) as Locale;
  const [t, works, areas, v2, wa] = await Promise.all([
    getTranslations('v2Inner.projects'),
    getTranslations('works'),
    getTranslations('areas'),
    getTranslations('v2Projects'),
    waProps(),
  ]);
  const rows: IndexRow[] = PROJECT_LIST_WORKS.map((work) => ({
    slug: work.slug,
    title: works(`${work.slug}.title`),
    kind: works(`${work.slug}.kind`),
    year: work.year,
    href: projectHref(locale, work.slug),
    image: work.previews?.desktop,
    phone: Boolean(work.previews?.mobile),
    areas: AREA_KEYS.filter((key) => isInArea(work, key)),
  }));

  return (
    <InnerShell page="projects">
      <Opening
        location={t('location')}
        title={v2('heroTitle')}
        statement={t('statement')}
        label={t('open')}
        direct
        dark
      >
        <ProjectGallery items={rows.filter((row) => row.image).map(({ slug, title, kind, href }) => ({ slug, title, kind, href }))} />
      </Opening>

      <section className="home-section inner-index" id="index" data-nav-compact="" {...wa('projects')}>
        <Label n={2}>{t('index')}</Label>
        <h2 className="home-section__heading">{t('indexTitle', { count: rows.length })}</h2>
        <p className="inner-index__concepts"><a href={getPathname({ locale, href: '/concepts' })} className="text-link" data-reveal="none">{t('concepts')} {ARROW}</a></p>
        <ProjectIndex
          rows={rows}
          areas={AREA_KEYS.map((key) => ({ key, label: areas(`${key}.label`), count: rows.filter((row) => row.areas.includes(key)).length }))}
          copy={{ all: t('allAreas'), filter: t('filter'), shown: t.raw('shown') as string }}
        />
        <aside className="inner-index__older" data-reveal="fade">
          <h3 className="inner-index__older-title">{t('olderTitle')}</h3>
          <p className="inner-index__older-text">{t('olderText')}</p>
          <a href={getPathname({ locale, href: '/contact' })} className="text-link">{t('olderCta')} {ARROW}</a>
        </aside>
      </section>
      <Closing text={t('end')} />
    </InnerShell>
  );
}
