import '@/styles/v2/pages/project.css';

import type { ReactNode } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import { type Project } from '@/lib/data';
import { getAdjacentProjects } from '@/lib/project-list';
import PageShell from './page-shell';
import Surface from '@/components/v2/surface';
import SplitHeading from '@/components/v2/split-heading';
import Lens from '@/components/v2/lens';
import DeviceMorph from '@/components/v2/device-morph';
import LayerStack, { type StackLayer } from '@/components/v2/layer-stack';
import ClosingBlock from '@/components/v2/closing-block';
import ProjectThumb from '@/components/v2/project-thumb';
import { ArrowIcon } from '@/components/v2/icons';
import { workKind } from '@/components/v2/work-kind';
import CoverLayerStack from '@/components/v2-project/cover-layer-stack';

export interface RelatedSolution {
  slug: string;
  title: string;
}

interface Props {
  project: Project;
  relatedSolutions?: RelatedSolution[];
}

interface CaseStudy {
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  outcome: string;
}

/** Katman başlığı vurgu cümlesinin "Başlık: ..." önekiyse metinden düşülür (başlık iki kez okunmasın). */
function layerText(highlight: string, title: string, locale: string) {
  const prefix = `${title}:`;
  if (!highlight.toLocaleLowerCase(locale).startsWith(prefix.toLocaleLowerCase(locale))) return highlight;
  const rest = highlight.slice(prefix.length).trim();
  // Paket/ürün adıyla başlıyorsa (react-leaflet-cluster, next-intl) büyük harfe çevrilmez.
  if (/^\S*[-.]/.test(rest)) return rest;
  return rest.charAt(0).toLocaleUpperCase(locale) + rest.slice(1);
}

/**
 * Proje detayı (site-v2): mercekli açılış → açık yüzeyde özet ve künye → "tek site, her ekran" (masaüstü + telefon
 * görüntüsü olan projede) → vaka metni ve katmanlar (caseStudy olan projede) → ilgili çözümler → kapanış ve sıradaki
 * proje. Eksik veri bölümü düşürür; boş bölüm render edilmez.
 */
export default async function ProjectDetail({ project, relatedSolutions = [] }: Props) {
  const locale = await getLocale();
  const [td, tw, ts, tp, tc] = await Promise.all([
    getTranslations('projectDetail'),
    getTranslations('works'),
    getTranslations('stories'),
    getTranslations('v2Project'),
    getTranslations('common'),
  ]);

  const slug = project.slug;
  const isWork = project.type === 'work';
  const ns = isWork ? tw : ts;
  const title = ns.has(`${slug}.title`) ? ns(`${slug}.title`) : project.title;
  const summary = isWork
    ? tw.has(`${slug}.summary`) ? tw(`${slug}.summary`) : project.summary
    : ts.has(`${slug}.sub`) ? ts(`${slug}.sub`) : project.sub;
  const body: string[] = ns.has(`${slug}.body`) ? (ns.raw(`${slug}.body`) as string[]) : project.body;
  const kind = isWork ? workKind(tw, project) : undefined;
  const scope = isWork ? project.scope : undefined;
  const collaborator = isWork ? project.collaborator : undefined;
  const liveUrl = isWork ? project.url : undefined;
  const desktop = isWork ? project.previews?.desktop : undefined;
  const mobile = isWork ? project.previews?.mobile : undefined;

  const caseStudy = isWork && tw.has(`${slug}.caseStudy.challenge`) ? (tw.raw(`${slug}.caseStudy`) as CaseStudy) : null;
  const picks = caseStudy && tp.has(`layers.${slug}`) ? (tp.raw(`layers.${slug}`) as { i: number; title: string }[]) : [];
  const layers: StackLayer[] = caseStudy
    ? picks
        .filter((p) => caseStudy.highlights[p.i])
        .map((p) => ({ title: p.title, text: layerText(caseStudy.highlights[p.i], p.title, locale) }))
    : [];
  const used = new Set(picks.map((p) => p.i));
  const moreHighlights = caseStudy ? caseStudy.highlights.filter((_, i) => !used.has(i)) : [];

  const { prev, next } = getAdjacentProjects(slug);
  const projectTitle = (p: Project) => (p.type === 'work' && tw.has(`${p.slug}.title`) ? tw(`${p.slug}.title`) : p.title);
  const nextKind = next?.type === 'work' ? workKind(tw, next) : undefined;

  const facts: { k: string; v: ReactNode; lang?: string }[] = [];
  if (project.client) facts.push({ k: td('client'), v: project.client });
  facts.push({ k: td('year'), v: project.year });
  if (scope || kind) facts.push({ k: td('scope'), v: scope || kind?.text, lang: scope ? undefined : kind?.lang });
  facts.push({ k: td('role'), v: project.role });
  if (collaborator) facts.push({ k: td('collab'), v: collaborator });

  const hasMorph = Boolean(desktop && mobile);
  const linksInOverview = !caseStudy && !hasMorph;
  // Kapanış yüzeyi son bölümün tersi: vaka (koyu) varsa açık, yoksa koyu.
  const closingTone = caseStudy ? 'light' : 'dark';

  const links = (
    <div className="v2-project-links">
      {relatedSolutions.length > 0 ? (
        <div className="v2-project-row">
          <h2 className="v2-title v2-project-row__k">{tc('relatedSolutions')}</h2>
          <ul className="v2-project-related">
            {relatedSolutions.map((s) => (
              <li key={s.slug}>
                <Link href={{ pathname: '/solutions/[slug]', params: { slug: s.slug } }} className="v2-project-related__link">
                  <span>{s.title}</span>
                  <ArrowIcon size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <nav className="v2-project-pager" aria-label={tc('projects')}>
        {prev ? (
          <Link href={{ pathname: '/projects/[slug]', params: { slug: prev.slug } }} className="v2-project-pager__prev">
            <span className="v2-label v2-muted">{tp('prevProject')}</span>
            <span className="v2-project-pager__title">{projectTitle(prev)}</span>
          </Link>
        ) : null}
        <Link href="/projects" className="v2-button v2-button--ghost">
          {tp('allProjects')}
        </Link>
      </nav>
    </div>
  );

  return (
    <PageShell bare>
      {/* 1. Açılış: mercek altında gerçek ekran görüntüsü; görüntü yoksa tipografik açılış. */}
      <section
        className={`v2-project-hero ${desktop ? 'v2-project-hero--lens' : 'v2-project-hero--type'}`}
        data-v2-surface="dark"
        data-v2-section={title}
      >
        <div className="v2-project-hero__head">
          {kind ? (
            <p className="v2-label v2-project-hero__kind" lang={kind.lang}>
              {kind.text}
            </p>
          ) : null}
          <SplitHeading as="h1" text={title} size="display-lg" hero className="v2-project-hero__title" />
        </div>
        {desktop ? (
          <>
            <Lens src={desktop} alt={tp('lensAlt', { title })} priority className="v2-project-hero__lens" />
            {/* Açık renkli ekran görüntülerinde başlık okunur kalsın: yalnız sol alta koyu geçiş. */}
            <span className="v2-project-hero__scrim" aria-hidden="true" />
          </>
        ) : (
          <p className="v2-project-hero__year" aria-hidden="true">
            {project.year}
          </p>
        )}
      </section>

      {/* 2. Özet ve künye. */}
      <Surface tone="light" enter="sheet" label={tp('sections.overview')} className="v2-project-overview">
        <SplitHeading as="h2" text={summary} size="heading" className="v2-project-overview__summary" />
        <div className="v2-project-overview__grid">
          <div className="v2-project-overview__side">
            <dl className="v2-project-facts">
              {facts.map((f) => (
                <div key={f.k} className="v2-project-facts__item">
                  <dt className="v2-label v2-muted">{f.k}</dt>
                  <dd lang={f.lang}>{f.v}</dd>
                </div>
              ))}
            </dl>
            {liveUrl ? (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="v2-button v2-project-live">
                {td('visit')} <ArrowIcon />
              </a>
            ) : null}
          </div>
          <div className="v2-project-overview__body">
            {mobile && !desktop ? (
              <ProjectThumb
                title={title}
                src={mobile}
                variant="mobile"
                alt={tp('phoneAlt', { title })}
                sizes="240px"
                className="v2-project-overview__phone"
              />
            ) : null}
            <div className="v2-project-prose">
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {project.tags.length > 0 ? (
              <ul className="v2-project-tags" aria-label={td('scope')}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        {/* Vaka ve "her ekran" yoksa bağlantılar ayrı bir yüzey açmadan özetin sonunda durur (boş bölüm olmasın). */}
        {linksInOverview ? links : null}
      </Surface>

      {/* 3. Tek site, her ekran: yalnız iki görüntüsü de olan projede. */}
      {hasMorph ? (
        <Surface tone="light" flush label={tp('sections.screens')} className="v2-project-screens">
          <DeviceMorph desktop={desktop!} mobile={mobile!} name={title} className="v2-project-morph">
            <h2 className="v2-heading">{tp('screensTitle')}</h2>
            <p className="v2-muted">{tp('screensText')}</p>
          </DeviceMorph>
        </Surface>
      ) : null}

      {/* 4. Vaka: zorluk, çözüm, katmanlar, sonuç; ardından ilgili çözümler ve gezinme. */}
      {caseStudy ? (
        <Surface tone="dark" enter="sheet" label={tp('sections.case')} className="v2-project-case">
          <h2 className="v2-visually-hidden">{tp('sections.case')}</h2>
          <div className="v2-project-row">
            <h3 className="v2-title v2-project-row__k">{td('caseChallenge')}</h3>
            <p className="v2-project-case__lead">{caseStudy.challenge}</p>
          </div>
          <div className="v2-project-row">
            <h3 className="v2-title v2-project-row__k">{td('caseSolution')}</h3>
            <p className="v2-project-prose">{caseStudy.solution}</p>
          </div>

          {layers.length > 0 ? (
            <div className="v2-project-case__layers">
              {desktop ? (
                <LayerStack image={desktop} imageAlt={tp('lensAlt', { title })} layers={layers} className="v2-project-stack">
                  <h3 className="v2-heading">{tp('layersTitle')}</h3>
                  <p className="v2-muted">{tp('layersText')}</p>
                </LayerStack>
              ) : (
                <CoverLayerStack
                  cover={<ProjectThumb title={title} kind={kind?.text} kindLang={kind?.lang} />}
                  layers={layers}
                  className="v2-project-stack"
                >
                  <h3 className="v2-heading">{tp('layersTitle')}</h3>
                  <p className="v2-muted">{tp('layersText')}</p>
                </CoverLayerStack>
              )}
            </div>
          ) : null}

          {moreHighlights.length > 0 ? (
            <div className="v2-project-row">
              <h3 className="v2-title v2-project-row__k">{layers.length > 0 ? tp('moreHighlights') : td('caseHighlights')}</h3>
              <ul className="v2-project-points">
                {moreHighlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="v2-project-row">
            <h3 className="v2-title v2-project-row__k">{td('caseStack')}</h3>
            {/* lang="en": teknoloji adları İngilizce; büyük harfte Türkçe "İ" oluşmasın. */}
            <ul className="v2-project-tags" lang="en">
              {caseStudy.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="v2-project-row v2-project-outcome">
            <h3 className="v2-title v2-project-row__k">{td('caseOutcome')}</h3>
            <p className="v2-title v2-project-outcome__text">{caseStudy.outcome}</p>
          </div>
          {links}
        </Surface>
      ) : hasMorph ? (
        <Surface tone="light" className="v2-project-tail">
          {links}
        </Surface>
      ) : null}

      {/* 5. Kapanış ve sıradaki proje (tablodan gizli projelerde sıradaki yok). */}
      <ClosingBlock
        tone={closingTone}
        next={
          next
            ? {
                href: { pathname: '/projects/[slug]', params: { slug: next.slug } },
                title: projectTitle(next),
                kind: nextKind?.text,
                kindLang: nextKind?.lang,
                image: next.type === 'work' ? next.previews?.desktop : undefined,
              }
            : undefined
        }
      />
    </PageShell>
  );
}
