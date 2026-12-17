import '@/styles/v2/pages/blog.css';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { pickMessages } from '@/lib/pick-messages';
import Surface from '@/components/v2/surface';
import { Link } from '@/components/navigation/intent-link';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import BlogToc from '@/components/blog-toc';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { legalMdxComponents } from '@/components/mdx/legal-components';
import { extractHeadings } from '@/lib/blog';
import { LEGAL, LEGAL_HREF, LEGAL_PAGES, LEGAL_READY, type LegalPage } from '@/lib/legal';
import { getLegalDocument } from '@/lib/legal-content';
import {
  buildPageMetadata,
  absoluteUrl,
  breadcrumbJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/seo';
import type { Locale } from '@/lib/site';

const mdxOptions: MDXRemoteProps['options'] = {
  // Blog ile ayni sebep: component'lere JSX ifadesi gecebilmek icin JS acik kalmali.
  blockJS: false,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  },
};

export async function buildLegalMetadata(locale: string, page: LegalPage): Promise<Metadata> {
  if (!LEGAL_READY) return { title: 'Not Found', robots: { index: false, follow: false } };

  const doc = getLegalDocument(locale as Locale, page);
  return buildPageMetadata({
    locale: locale as Locale,
    href: LEGAL_HREF[page],
    title: doc.title,
    description: doc.description,
  });
}

export default async function LegalPageView({ locale, page }: { locale: string; page: LegalPage }) {
  setRequestLocale(locale);
  // Veri sorumlusu bilgisi eksikse metin yayina cikmaz.
  if (!LEGAL_READY) notFound();

  const doc = getLegalDocument(locale as Locale, page);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: 'legal' });
  const url = absoluteUrl(locale as Locale, LEGAL_HREF[page]);
  const headings = extractHeadings(doc.content);

  return (
    <NextIntlClientProvider messages={pickMessages(messages, ['common'] as const)}>
      <JsonLd
        data={[
          organizationJsonLd(),
          webPageJsonLd({
            url,
            name: doc.title,
            description: doc.description,
            locale: locale as Locale,
            dateModified: LEGAL.updated,
          }),
          breadcrumbJsonLd([
            { name: 'Piton', url: absoluteUrl(locale as Locale, '/') },
            { name: doc.title, url },
          ]),
        ]}
      />

      <PageShell bare>
        <Surface tone="dark" label={doc.title} className="v2-blog-post-head v2-blog-legal-head">
          <h1 className="v2-blog-post-title">{doc.title}</h1>
          <p className="v2-blog-post-desc v2-muted">{doc.description}</p>
        </Surface>

        <Surface tone="light" enter="sheet" as="article" label={t(page)} className="v2-blog-article">
          <div className="v2-blog-article__grid">
            {headings.length > 2 && <BlogToc title={t('toc')} headings={headings} />}

            <div className="v2-blog-article__main">
              <div className="v2-blog-prose">
                <MDXRemote
                  source={doc.content}
                  options={mdxOptions}
                  components={{ ...mdxComponents, ...legalMdxComponents(locale as Locale) }}
                />
              </div>

              <nav className="v2-blog-legal-nav" aria-label={t('navLabel')}>
                {LEGAL_PAGES.filter((p) => p !== page).map((p) => (
                  <Link key={p} href={LEGAL_HREF[p]} className="v2-blog-legal-nav__link">
                    {t(p)} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </Surface>
      </PageShell>
    </NextIntlClientProvider>
  );
}
