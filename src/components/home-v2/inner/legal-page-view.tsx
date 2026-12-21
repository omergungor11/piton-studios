import { getLocale, getTranslations } from 'next-intl/server';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import BlogToc from '@/components/blog-toc';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { legalMdxComponents } from '@/components/mdx/legal-components';
import { extractHeadings } from '@/lib/blog';
import { LEGAL, LEGAL_HREF, LEGAL_PAGES, type LegalPage } from '@/lib/legal';
import type { LegalDocument } from '@/lib/legal-content';
import { ARROW, waProps } from '../sections';
import { InnerShell, Label } from './shell';
import './blog.css';
import './legal.css';

const mdxOptions: MDXRemoteProps['options'] = {
  // Blog ile ayni sebep: component'lere JSX ifadesi gecebilmek icin JS acik kalmali.
  blockJS: false,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  },
};

export default async function LegalPageView({ page, doc }: { page: LegalPage; doc: LegalDocument }) {
  const locale = (await getLocale()) as Locale;
  const [t, l, wa] = await Promise.all([getTranslations('v2InnerLegal'), getTranslations('legal'), waProps()]);
  const headings = extractHeadings(doc.content);
  const updated = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${LEGAL.updated}T00:00:00Z`),
  );

  return (
    <InnerShell page="legal">
      <section className="home-section home-about home-about--direct surface-white inner-legal-head" data-surface-layer="silk" data-bend="0" id="about" data-section-label={l(page)} {...wa('about')}>
        <div className="about__pin about__pin--stage">
          <Label n={1}>{l('navLabel')}</Label>
          <h1 className="inner-legal-title">{doc.title}</h1>
          <p className="inner-legal-updated">
            <span>{t('updated')}</span> <time dateTime={LEGAL.updated}>{updated}</time>
          </p>
        </div>
      </section>

      <article className="home-section surface-white inner-blog-article inner-legal-article" data-surface-shader="silk" data-nav-compact="" id="article" aria-label={t('article')}>
        <div className="inner-blog-article__grid">
          <BlogToc title={l('toc')} headings={headings} />
          <div className="inner-blog-article__main">
            <div className="inner-blog-prose">
              <MDXRemote source={doc.content} options={mdxOptions} components={{ ...mdxComponents, ...legalMdxComponents(locale) }} />
            </div>
            <nav className="inner-legal-nav" aria-label={t('others')}>
              <p className="inner-legal-nav__title">{t('others')}</p>
              {LEGAL_PAGES.filter((p) => p !== page).map((p, i) => (
                <a key={p} href={getPathname({ locale, href: LEGAL_HREF[p] })} className="inner-legal-nav__link">
                  <i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i>
                  <span>{l(p)}</span> {ARROW}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </article>
    </InnerShell>
  );
}
