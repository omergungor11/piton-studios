import '@/styles/v2/pages/pages.css';
import type { ReactNode } from 'react';
import { Link } from '@/components/navigation/intent-link';
import { getPathname } from '@/i18n/navigation';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import Surface from '@/components/v2/surface';
import StatementHero from '@/components/v2/statement-hero';
import SplitHeading from '@/components/v2/split-heading';
import ClosingBlock from '@/components/v2/closing-block';
import ProjectThumb from '@/components/v2/project-thumb';
import { ArrowIcon } from '@/components/v2/icons';
import { messageString } from '@/lib/sectors';
import type { LandingRelations, LandingText } from '@/lib/landing';
import { absoluteUrl, organizationJsonLd, breadcrumbJsonLd, webPageJsonLd, type Href } from '@/lib/seo';
import type { Locale } from '@/lib/site';

export interface LandingUi {
  eyebrow: string;
  whatWeDo: string;
  painFallback?: string;
  detailTitle: string;
  relatedProjects: string;
  relatedServices: string;
  relatedFaq: string;
  relatedPosts: string;
  viewAll: string;
  ctaTitle: string;
  ctaSub: string;
  ctaButton: string;
}

export interface LandingCrossLinks {
  title: string;
  links: { href: Href; label: string }[];
}

/**
 * Üç tür aynı veriyi paylaşır ama farklı okunur:
 * sector: görsel ağırlıklı (ilgili işler büyük küçük görsellerle, hizmetler satır satır);
 * solution: tek hizmete odaklı (hizmet büyük bir panel, işler yazı satırı);
 * location: sade ve düz yazı (görselsiz iş listesi, hizmetler kısa bağlantılar, diğer şehirler büyük yazıyla).
 */
export type LandingVariant = 'sector' | 'solution' | 'location';

interface Props {
  locale: Locale;
  messages: unknown;
  url: string;
  text: LandingText;
  relations: LandingRelations;
  ui: LandingUi;
  /** Liste sayfası (örneğin /bolgeler): breadcrumb'in orta halkası. */
  parent: { name: string; href: Href };
  /** Sayfa sonunda iç linkleme (ilgili şehirler / çözümler). */
  crossLinks?: LandingCrossLinks[];
  variant?: LandingVariant;
  /** Sektör sayfası WebPage yerine CollectionPage ister. */
  pageType?: 'CollectionPage';
  /** Hizmetlerin ardına konan ek blok (sektörde ilgili çözümler). Kendi bölüm başlığını taşır. */
  extra?: ReactNode;
}

type Tone = 'dark' | 'light';
interface Block {
  key: string;
  label: string;
  render: (tone: Tone) => ReactNode;
}

export default function LandingView({
  locale,
  messages,
  url,
  text,
  relations,
  ui,
  parent,
  crossLinks = [],
  variant = 'solution',
  pageType,
  extra,
}: Props) {
  const { works, services, faqLinks, posts } = relations;
  const faqPath = getPathname({ href: '/faq', locale });

  const workTitle = (slug: string, fallback: string) => messageString(messages, ['works', slug, 'title']) ?? fallback;
  const serviceTitle = (slug: string, fallback: string) => messageString(messages, ['servicesList', slug, 'title']) ?? fallback;
  const serviceDesc = (slug: string, fallback: string) => messageString(messages, ['servicesList', slug, 'desc']) ?? fallback;
  const workKindText = (slug: string, fallback: string) => {
    const translated = messageString(messages, ['works', slug, 'kind']);
    return translated ? { text: translated } : { text: fallback, lang: 'en' };
  };

  const blocks: Block[] = [];

  if (text.painPoints.length > 0) {
    blocks.push({
      key: 'pain',
      label: text.painTitle ?? ui.painFallback ?? ui.detailTitle,
      render: () => (
        <div className="v2-pages-split">
          {text.painTitle ? <SplitHeading size="heading" text={text.painTitle} /> : <span />}
          <ul className="v2-pages-statements">
            {text.painPoints.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      ),
    });
  }

  if (text.detail.length > 0) {
    blocks.push({
      key: 'detail',
      label: ui.detailTitle,
      render: () => (
        <div className="v2-pages-split">
          <SplitHeading size="heading" text={ui.detailTitle} />
          <div className="v2-pages-prose">
            {text.detail.map((paragraph, i) => (
              <p key={i} className={i === 0 ? 'v2-lead' : 'v2-muted'}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      ),
    });
  }

  if (text.bullets.length > 0) {
    blocks.push({
      key: 'bullets',
      label: ui.whatWeDo,
      render: () => (
        <div className="v2-pages-split">
          <SplitHeading size="heading" text={ui.whatWeDo} />
          <ul className="v2-pages-bullets">
            {text.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        </div>
      ),
    });
  }

  if (works.length > 0) {
    blocks.push({
      key: 'works',
      label: ui.relatedProjects,
      render: () => (
        <>
          <div className="v2-pages-bar">
            <SplitHeading size="heading" text={ui.relatedProjects} />
            <Link href="/projects" className="v2-link">
              {ui.viewAll} <ArrowIcon />
            </Link>
          </div>
          {variant === 'location' ? (
            <ul className="v2-pages-textrows">
              {works.map((w) => (
                <li key={w.slug}>
                  <Link href={{ pathname: '/projects/[slug]', params: { slug: w.slug } }}>
                    <span className="v2-title">{workTitle(w.slug, w.title)}</span>
                    <span className="v2-muted">{workKindText(w.slug, w.kind).text}</span>
                    <ArrowIcon size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ul className={`v2-pages-works v2-pages-works--${variant}`}>
              {works.map((w) => {
                const kind = workKindText(w.slug, w.kind);
                return (
                  <li key={w.slug}>
                    <Link href={{ pathname: '/projects/[slug]', params: { slug: w.slug } }} className="v2-pages-work">
                      <ProjectThumb
                        title={workTitle(w.slug, w.title)}
                        src={w.previews?.desktop}
                        kind={kind.text}
                        kindLang={kind.lang}
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      />
                      <span className="v2-pages-work__title">{workTitle(w.slug, w.title)}</span>
                      <span className="v2-pages-work__meta v2-muted">
                        {w.client && w.client !== w.title && w.client !== workTitle(w.slug, w.title) ? `${w.client} · ` : ''}
                        {kind.text}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ),
    });
  }

  if (services.length > 0) {
    blocks.push({
      key: 'services',
      label: ui.relatedServices,
      render: () => {
        if (variant === 'solution') {
          const [main, ...rest] = services;
          return (
            <div className="v2-pages-split">
              <SplitHeading size="heading" text={ui.relatedServices} />
              <div className="v2-pages-feature">
                <Link href={{ pathname: '/services/[slug]', params: { slug: main.slug } }} className="v2-pages-feature__main">
                  <span className="v2-heading">{serviceTitle(main.slug, main.title)}</span>
                  <span className="v2-lead v2-muted">{serviceDesc(main.slug, main.desc)}</span>
                  <span className="v2-pages-feature__go">
                    <ArrowIcon size={24} />
                  </span>
                </Link>
                {rest.length > 0 ? (
                  <ul className="v2-pages-pills">
                    {rest.map((s) => (
                      <li key={s.slug}>
                        <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }}>{serviceTitle(s.slug, s.title)}</Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          );
        }
        if (variant === 'location') {
          return (
            <div className="v2-pages-split">
              <SplitHeading size="heading" text={ui.relatedServices} />
              <ul className="v2-pages-pills v2-pages-pills--lg">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }}>{serviceTitle(s.slug, s.title)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <div className="v2-pages-split">
            <SplitHeading size="heading" text={ui.relatedServices} />
            <ul className="v2-pages-svcrows">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={{ pathname: '/services/[slug]', params: { slug: s.slug } }}>
                    <span className="v2-title">{serviceTitle(s.slug, s.title)}</span>
                    <span className="v2-muted">{serviceDesc(s.slug, s.desc)}</span>
                    <ArrowIcon size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      },
    });
  }

  if (extra) blocks.push({ key: 'extra', label: ui.relatedServices, render: () => extra });

  if (faqLinks.length > 0 || posts.length > 0) {
    blocks.push({
      key: 'faq',
      label: ui.relatedFaq,
      render: () => (
        <div className="v2-pages-split">
          <SplitHeading size="heading" text={ui.relatedFaq} />
          <div className="v2-pages-prose">
            {faqLinks.length > 0 ? (
              <ul className="v2-pages-linklist">
                {faqLinks.map((f) => (
                  <li key={f.id}>
                    <a href={`${faqPath}#faq-${f.id}`}>
                      <span>{f.q}</span>
                      <ArrowIcon size={20} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {posts.length > 0 ? (
              <div className="v2-pages-posts">
                <p className="v2-label v2-muted">{ui.relatedPosts}</p>
                <ul>
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }} className="v2-link">
                        {post.title} <ArrowIcon />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ),
    });
  }

  crossLinks
    .filter((group) => group.links.length > 0)
    .forEach((group, gi) => {
      blocks.push({
        key: `cross-${gi}`,
        label: group.title,
        render: () => (
          <div className="v2-pages-split">
            <h2 className="v2-title">{group.title}</h2>
            <ul className={variant === 'location' ? 'v2-pages-cities' : 'v2-pages-pills'}>
              {group.links.map((l) => (
                <li key={l.label}>
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <Link href={l.href as any}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ),
      });
    });

  // Hero koyu; bölümler sırayla açık/koyu. Kapanış son bölümün tersi.
  const tones: Tone[] = blocks.map((_, i) => (i % 2 === 0 ? 'light' : 'dark'));
  const closingTone: Tone = blocks.length % 2 === 0 ? 'light' : 'dark';

  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({
              url,
              name: text.metaTitle,
              description: text.metaDescription,
              locale,
              breadcrumbUrl: `${url}#breadcrumb`,
              speakableSelectors: ['h1', '.sec-intro'],
            }),
            ...(pageType ? { '@type': pageType } : {}),
          },
          works.length > 0
            ? {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                '@id': `${url}#projects`,
                name: ui.relatedProjects,
                itemListElement: works.map((w, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name: workTitle(w.slug, w.title),
                  url: absoluteUrl(locale, { pathname: '/projects/[slug]', params: { slug: w.slug } }),
                })),
              }
            : null,
          {
            ...breadcrumbJsonLd([
              { name: 'Piton', url: absoluteUrl(locale, '/') },
              { name: parent.name, url: absoluteUrl(locale, parent.href) },
              { name: text.title, url },
            ]),
            '@id': `${url}#breadcrumb`,
          },
        ]}
      />

      <PageShell bare>
        <StatementHero
          title={text.title}
          kicker={ui.eyebrow}
          size="md"
          label={text.title}
          meta={text.intro ? <p className="sec-intro">{text.intro}</p> : undefined}
        />
        {blocks.map((block, i) => (
          <Surface key={block.key} tone={tones[i]} enter="sheet" label={block.label} className={`v2-pages-landing v2-pages-landing--${block.key}`}>
            {block.render(tones[i])}
          </Surface>
        ))}
        <ClosingBlock tone={closingTone} title={text.ctaText ?? ui.ctaTitle} text={ui.ctaSub} />
      </PageShell>
    </>
  );
}
