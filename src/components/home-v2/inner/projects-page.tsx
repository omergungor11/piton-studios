import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import { WORKS } from '@/lib/data';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { AREA_KEYS, isInArea } from '@/lib/studio-stats';
import { projectHref, waProps } from '../sections';
import ProjectRiver from '../project-river';
import ProjectIndex, { type IndexRow } from './project-index';
import { Closing, InnerShell, Label, Opening } from './shell';

export default async function ProjectsPage() {
  const locale = (await getLocale()) as Locale;
  const [t, page, works, areas, v2, wa] = await Promise.all([
    getTranslations('v2Inner.projects'),
    getTranslations('projectsPage'),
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
    areas: AREA_KEYS.filter((key) => isInArea(work, key)),
  }));

  return (
    <InnerShell page="projects">
      <Opening
        location={t('location')}
        title={v2('heroTitle')}
        statement={t('statement')}
        label={t('open')}
        line1={t('line1', { count: WORKS.length })}
        line2={t('line2')}
        copy={[page('subtitle')]}
        image={rows.filter((row) => row.image).slice(0, 24).map((row) => `/v2/images/river/${row.slug}.webp`).join(',')}
      />

      <section className="home-section river" id="stream" data-nav-compact="" {...wa('projects')}>
        <Label n={2}>{t('stream')}</Label>
        <h2 className="home-section__heading river__title">{t('streamTitle')}</h2>
        <ProjectRiver items={rows.filter((row) => row.image).map(({ slug, title, kind, href }) => ({ slug, title, kind, href }))} />
      </section>

      <section className="home-section inner-index" id="index" data-nav-compact="" {...wa('projects')}>
        <Label n={3}>{t('index')}</Label>
        <h2 className="home-section__heading">{t('indexTitle', { count: rows.length })}</h2>
        <ProjectIndex
          rows={rows}
          areas={AREA_KEYS.map((key) => ({ key, label: areas(`${key}.label`), count: rows.filter((row) => row.areas.includes(key)).length }))}
          copy={{ all: t('allAreas'), filter: t('filter'), shown: t.raw('shown') as string }}
        />
      </section>
      <Closing text={t('end')} />
    </InnerShell>
  );
}
