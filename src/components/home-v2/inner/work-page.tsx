import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import type { Project } from '@/lib/data';
import { ARROW, waLink, waProps } from '../sections';
import ProjectCarousel from '../project-carousel';
import { PROJECT_SAMPLES } from '../project-sample';
import { InnerShell, Label, carouselItems, pad } from './shell';
import { isNorthCyprusWork } from '@/lib/locations';
import './work.css';

export interface RelatedSolution {
  slug: string;
  title: string;
}

interface CaseStudy {
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  outcome: string;
}

interface Row {
  title: string;
  text: string;
  tags?: string[];
}

/** Elle yazılmış proje metni (messages/v2/innerWork → samples.<slug>). */
interface Sample {
  line: string;
  why1: string;
  why2: string;
  whyText: string;
  made1: string;
  made2: string;
  made: Row[];
  result: string;
  resultNote: string;
}

/** "Başlık: ..." önekiyle başlayan vurgu cümlesinden başlık düşülür (aynı şey iki kez okunmasın). */
function layerText(highlight: string, title: string, locale: string) {
  const prefix = `${title}:`;
  if (!highlight.toLocaleLowerCase(locale).startsWith(prefix.toLocaleLowerCase(locale))) return highlight;
  const rest = highlight.slice(prefix.length).trim();
  if (/^\S*[-.]/.test(rest)) return rest;
  return rest.charAt(0).toLocaleUpperCase(locale) + rest.slice(1);
}

/** İlk cümle büyük, kalanı küçük yazılır (sonuç metni tek blok halinde çok ağır). */
function splitFirst(text: string): string[] {
  const at = text.search(/[.!?](\s)/);
  if (at < 0) return [text];
  return [text.slice(0, at + 1), text.slice(at + 2)].filter(Boolean);
}

/**
 * Proje detayı, anasayfanın motoruyla. Sıra: küreli kapak → cümle → proje (neden) → her ekran → neler yaptık → sonuç / künye →
 * diğer projeler. Elle yazılmış metni olan projeler (innerWork.samples) onu kullanır; diğerleri `works.<slug>` alanlarından kurulur
 * ve verisi olmayan bölüm çıkmaz. Bölüm numaraları çıkan bölümlere göre ardışıktır.
 */
export default async function WorkPage({
  project,
  relatedSolutions = [],
  relatedLocations = [],
  relatedSectors = [],
}: {
  project: Project;
  relatedSolutions?: RelatedSolution[];
  relatedLocations?: RelatedSolution[];
  relatedSectors?: RelatedSolution[];
}) {
  const locale = (await getLocale()) as Locale;
  const [t, works, stories, detail, layersT, common, inner, home, wa] = await Promise.all([
    getTranslations('v2InnerWork'),
    getTranslations('works'),
    getTranslations('stories'),
    getTranslations('projectDetail'),
    getTranslations('v2Project'),
    getTranslations('common'),
    getTranslations('v2Inner'),
    getTranslations('homeV2'),
    waProps(),
  ]);

  const slug = project.slug;
  const isWork = project.type === 'work';
  const ns = isWork ? works : stories;
  const title = ns.has(`${slug}.title`) ? ns(`${slug}.title`) : project.title;
  const kind = isWork ? (works.has(`${slug}.kind`) ? works(`${slug}.kind`) : project.kind) : undefined;
  const summary = isWork
    ? works.has(`${slug}.summary`) ? works(`${slug}.summary`) : project.summary
    : stories.has(`${slug}.sub`) ? stories(`${slug}.sub`) : project.sub;
  const body: string[] = ns.has(`${slug}.body`) ? (ns.raw(`${slug}.body`) as string[]) : project.body;
  const desktop = isWork ? project.previews?.desktop : undefined;
  const mobile = isWork ? project.previews?.mobile : undefined;
  const liveUrl = isWork ? project.url : undefined;
  const collaborator = isWork ? project.collaborator : undefined;
  const client = project.client;
  const own = !client || client === 'Piton';

  const sample = t.has(`samples.${slug}.line`) ? (t.raw(`samples.${slug}`) as Sample) : null;
  const config = PROJECT_SAMPLES[slug];
  const flow = sample && config?.flow ? Array.from({ length: config.flow }, (_, i) => `/v2/images/flow/${slug}/${i + 1}.webp`).join('|') : undefined;
  const caseStudy = !sample && isWork && works.has(`${slug}.caseStudy.challenge`) ? (works.raw(`${slug}.caseStudy`) as CaseStudy) : null;

  // Neler yaptık: elle yazılmış satırlar; yoksa vaka çalışmasının problem, çözüm ve başlıklı teknik kararları.
  let made: Row[] = [];
  let more: string[] = [];
  let stack: string[] = [];
  if (sample) {
    made = sample.made;
    stack = isWork && works.has(`${slug}.caseStudy.stack`) ? (works.raw(`${slug}.caseStudy.stack`) as string[]) : [];
  } else if (caseStudy) {
    const picks = layersT.has(`layers.${slug}`) ? (layersT.raw(`layers.${slug}`) as { i: number; title: string }[]) : [];
    const used = new Set(picks.map((p) => p.i));
    made = picks.filter((p) => caseStudy.highlights[p.i]).map((p) => ({ title: p.title, text: layerText(caseStudy.highlights[p.i], p.title, locale) }));
    more = caseStudy.highlights.filter((_, i) => !used.has(i));
    stack = caseStudy.stack;
  }

  const result = sample ? [sample.result, sample.resultNote] : caseStudy ? splitFirst(caseStudy.outcome) : [];
  const why = sample
    ? [sample.why1, sample.why2]
    : own
      ? [t('why.own1'), t('why.own2')]
      : [t('why.client1', { client }), t('why.client2', { client })];
  const whyText = sample ? [sample.whyText] : body;
  const whyLength = whyText.join(' ').length;

  const hasMorph = Boolean(desktop && mobile);
  let n = 0;
  const num = { project: ++n, screens: hasMorph ? ++n : 0, made: made.length || caseStudy ? ++n : 0, result: ++n, more: ++n };
  const facts: { k: string; v: string; lang?: string }[] = [];
  // Kendi işlerimizde müşteri satırı yok: bölüm başlığı zaten "müşterisi yok" diyor.
  if (client && !own) facts.push({ k: detail('client'), v: client });
  facts.push({ k: detail('year'), v: project.year });
  // Kuzey Kibris'taki isler tek kaynaktan (locations.ts); sehir yazilmaz.
  if (isNorthCyprusWork(project)) facts.push({ k: detail('region'), v: detail('northCyprus') });
  if (kind) facts.push({ k: t('kind'), v: kind, lang: works.has(`${slug}.kind`) ? undefined : 'en' });
  if (collaborator) facts.push({ k: detail('collab'), v: collaborator });
  const tags = !sample && !caseStudy ? project.tags : [];
  // Sonuç metni tek cümleyse (ya da hiç yoksa) künye görüntünün yanına, değilse altına yerleşir.
  const factsBeside = result.length < 2;
  // Açık yüzey koyu bir bölümün ardından gelir; "proje" bölümünden hemen sonra geliyorsa (ekran ve liste yok) koyu kalır.
  const light = Boolean(num.screens || num.made);

  return (
    <InnerShell page="project">
      <section
        className="hero hero--statement project-hero inner-work-hero"
        id="hero"
        data-orb=""
        data-orb-range="4.3"
        data-orb-start={desktop ? '2.6' : undefined}
        data-orb-project={desktop}
        data-orb-focus={config?.focus}
        data-section-label={t('label.project')}
        {...wa('project', title)}
      >
        <div className="hero__content">
          <span className="hero__location">{kind ? `${kind} · ${project.year}` : project.year}</span>
          <h1 className={`hero__title${title.length > 18 ? ' inner-work-hero__title--long' : ''}`}>{title}</h1>
        </div>
      </section>

      <section className="studio-description" id="studio-description" data-scroll-next="" data-scroll-position="middle" data-background-waves="off">
        <div className="studio-description__content">
          <p className="studio-description__text">{sample ? sample.line : summary}</p>
        </div>
      </section>

      <section className="home-section home-about surface-white" data-surface-layer="silk" data-scroll-buffer="0.7" data-orb-reveal="" data-bend="0" id="about" data-scroll-next="" {...wa('project', title)}>
        <div className={`about__pin${whyLength > 1000 ? ' inner-work-pin--free' : ''}`} data-bend-copy="" data-scroll-tail="0.6">
          <Label n={num.project}>{t('label.project')}</Label>
          <h2 className="home-section__heading about__heading">
            <span className="about__line">{why[0]}</span> <span className="about__line about__line--end">{why[1]}</span>
          </h2>
          <div className="about__intro">
            <div className={`home-section__copy about__copy${whyLength > 700 ? ' inner-work-copy--long' : ''}`} data-reveal="none">
              {whyText.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </div>
      </section>

      {hasMorph ? (
        <section className="home-section project-morph" id="screens" data-morph-track="">
          <div className="project-morph__pin">
            <Label n={num.screens}>{t('label.screens')}</Label>
            <h2 className="home-section__heading project-morph__heading">
              {t('screens1')}<br /><span>{t('screens2')}</span>
            </h2>
            <canvas className="project-morph__canvas" data-visual="showcase" data-morph="" data-cutout="" data-desktop={desktop} data-mobile={mobile} aria-hidden="true"></canvas>
            <p className="project-morph__width" aria-hidden="true">
              <span data-morph-px="">1440</span>px
            </p>
          </div>
        </section>
      ) : null}

      {num.made ? (
        <section className="home-section home-services" data-scroll-buffer="0.7" id="services">
          <Label n={num.made}>{t('label.made')}</Label>
          <div className="services__head">
            <h2 className="home-section__heading">
              {sample ? sample.made1 : t('made1')}<br /><span>{sample ? sample.made2 : t('made2')}</span>
            </h2>
          </div>
          {caseStudy ? (
            <div className="inner-work-case">
              {[
                [detail('caseChallenge'), caseStudy.challenge],
                [detail('caseSolution'), caseStudy.solution],
              ].map(([k, text]) => (
                <div key={k} className="inner-work-case__row" data-reveal="fade">
                  <h3>{k}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          ) : null}
          {made.length ? (
          <div className="services">
            <aside className="services__aside" aria-hidden="true">
              <div className="services__counter">
                <span className="services__digits">{made.map((_, i) => <span key={i}>{pad(i + 1)}</span>)}</span>
                <span className="services__total">/{pad(made.length)}</span>
              </div>
              <div className="services__ticks">{made.map((_, i) => <span key={i}></span>)}</div>
            </aside>
            <ol className="services__list">
              {made.map((row, i) => (
                <li key={row.title} className="service" data-reveal="row">
                  <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
                  <h3 className="service__title">{row.title}</h3>
                  <div className="service__body">
                    <p className="service__text">{row.text}</p>
                    {row.tags ? (
                      <ul className="service__tags">
                        {row.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          ) : null}
          {more.length ? (
            <div className="inner-work-more" data-reveal="fade">
              <h3>{made.length ? layersT('moreHighlights') : detail('caseHighlights')}</h3>
              <ul>{more.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
          ) : null}
          {stack.length ? (
            <p className="tech-stack" data-reveal="fade" lang="en">
              <span lang={locale}>{t('tech')}</span>{` ${stack.join(' · ')}`}
            </p>
          ) : null}
        </section>
      ) : null}

      <section
        className={`home-section studio-overview${light ? ' surface-white' : ''} inner-work-result${factsBeside ? ' inner-work-result--beside' : ''}${desktop ? '' : ' inner-work-result--bare'}`}
        data-surface-shader={light ? 'silk' : undefined}
        data-nav-compact=""
        id="result"
        {...wa('project', title)}
      >
        {desktop ? (
          <figure className={`studio-media${flow ? ' project-flow' : ''}`} data-bend="0.035" aria-hidden="true">
            <canvas className="studio-media__visual" data-visual="showcase" data-flow={flow} data-desktop={desktop} data-mobile={mobile} data-layout="banner" aria-hidden="true"></canvas>
          </figure>
        ) : null}
        <div className="home-section__split studio-split">
          <Label n={num.result}>{result.length ? t('label.result') : t('label.facts')}</Label>
          {result.length ? (
            <div className="studio-split__copy home-section__copy">
              {result.map((text) => <p key={text}>{text}</p>)}
            </div>
          ) : null}
        </div>
        <div className="inner-work-facts">
          {!result.length ? <h2 className="home-section__heading inner-work-facts__heading">{t('label.facts')}</h2> : null}
          <dl className="inner-work-facts__list">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd lang={f.lang}>{f.v}</dd>
              </div>
            ))}
          </dl>
          {tags.length ? (
            <p className="tech-stack inner-work-facts__tags" lang="en">
              <span lang={locale}>{t('tags')}</span>{` ${tags.join(' · ')}`}
            </p>
          ) : null}
          {liveUrl || relatedSolutions.length || relatedSectors.length || relatedLocations.length ? (
            <div className="inner-work-facts__links">
              {liveUrl ? (
                <a href={liveUrl} className="text-link inner-work-facts__live" target="_blank" rel="noopener noreferrer">
                  {detail('visit')} {ARROW}
                </a>
              ) : null}
              {relatedSolutions.length ? (
                <nav className="inner-work-facts__related" aria-label={common('relatedSolutions')}>
                  <p>{common('relatedSolutions')}</p>
                  <ul>
                    {relatedSolutions.map((s) => (
                      <li key={s.slug}>
                        <a href={getPathname({ locale, href: { pathname: '/solutions/[slug]', params: { slug: s.slug } } })} className="text-link">
                          {s.title} {ARROW}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
              {relatedSectors.length ? (
                <nav className="inner-work-facts__related" aria-label={common('relatedSectors')}>
                  <p>{common('relatedSectors')}</p>
                  <ul>
                    {relatedSectors.map((s) => (
                      <li key={s.slug}>
                        <a href={getPathname({ locale, href: { pathname: '/sectors/[slug]', params: { slug: s.slug } } })} className="text-link">
                          {s.title} {ARROW}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
              {relatedLocations.length ? (
                <nav className="inner-work-facts__related" aria-label={common('relatedLocations')}>
                  <p>{common('relatedLocations')}</p>
                  <ul>
                    {relatedLocations.map((l) => (
                      <li key={l.slug}>
                        <a href={getPathname({ locale, href: { pathname: '/locations/[slug]', params: { slug: l.slug } } })} className="text-link">
                          {l.title} {ARROW}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="home-section project-more" id="next" data-nav-compact="" {...wa('project', title)}>
        <Label n={num.more}>{t('label.more')}</Label>
        <ProjectCarousel items={await carouselItems(locale, slug)} allHref={getPathname({ locale, href: '/projects' })} allLabel={inner('all')} />
        <div className="project-more__contact" data-reveal="fade">
          <p>{t('similar')}</p>
          <a href={waLink(home('wa.project.message', { title }))} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
        </div>
      </section>
    </InnerShell>
  );
}
