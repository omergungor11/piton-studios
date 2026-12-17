import '@/styles/v2/pages/blog.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import Surface from '@/components/v2/surface';
import SplitHeading from '@/components/v2/split-heading';
import FeaturedPost from '@/components/v2-blog/featured-post';
import TopicBar from '@/components/v2-blog/topic-bar';
import BlogPostList from '@/components/blog-post-list';
import BlogPagination from '@/components/blog-pagination';
import { getAllPosts, getAllTags, getPageCount, paginatePosts } from '@/lib/blog';
import { blogPageHref } from '@/lib/blog-links';
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, organizationJsonLd } from '@/lib/seo';
import { SITE_URL, type Locale } from '@/lib/site';

export const BLOG_NAMESPACES = ['common'] as const;

/** Blog listesinin tum sayfalarinda ortak govde — /blog ve /blog/sayfa/[page] ayni gorunur. */
export default async function BlogIndexView({ locale, page }: { locale: Locale; page: number }) {
  const t = await getTranslations('blog');
  const v = await getTranslations('v2Blog');
  const messages = await getMessages();

  const allPosts = getAllPosts(locale);
  const totalPages = getPageCount(allPosts.length);
  const posts = paginatePosts(allPosts, page);
  const tags = getAllTags(locale);
  const featured = page === 1 ? posts[0] : undefined;
  const rows = featured ? posts.slice(1) : posts;

  const url = absoluteUrl(locale, blogPageHref(page));
  const prevUrl = page > 1 ? absoluteUrl(locale, blogPageHref(page - 1)) : undefined;
  const nextUrl = page < totalPages ? absoluteUrl(locale, blogPageHref(page + 1)) : undefined;

  const crumbs = [
    { name: 'Piton', url: absoluteUrl(locale, '/') },
    { name: t('title'), url: absoluteUrl(locale, '/blog') },
    ...(page > 1
      ? [{ name: t('pagination.status', { page, total: totalPages }), url }]
      : []),
  ];

  return (
    <NextIntlClientProvider messages={pickMessages(messages, BLOG_NAMESPACES)}>
      {/* React 19 <link> etiketlerini <head>'e tasir — sayfalanmis liste iliskisi. */}
      {prevUrl && <link rel="prev" href={prevUrl} />}
      {nextUrl && <link rel="next" href={nextUrl} />}

      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            '@id': `${SITE_URL}/#blog`,
            name: t('title'),
            description: t('metaDescription'),
            url: absoluteUrl(locale, '/blog'),
            inLanguage: locale,
          },
        ]}
      />

      <PageShell bare>
        <Surface tone="dark" label={t('title')} className="v2-blog-open">
          <div className="v2-blog-open__head">
            <SplitHeading as="h1" hero size="display" text={v('open')} />
            <p className="v2-blog-open__count v2-muted">{v('postCount', { count: allPosts.length })}</p>
          </div>
          {featured && <FeaturedPost post={featured} locale={locale} />}
        </Surface>

        <Surface tone="light" enter="sheet" label={v('posts')} className="v2-blog-index">
          <TopicBar tags={tags} />
          <BlogPostList posts={rows} locale={locale} />
          <BlogPagination page={page} totalPages={totalPages} hrefFor={blogPageHref} />
        </Surface>
      </PageShell>
    </NextIntlClientProvider>
  );
}

/** /blog ve /blog/sayfa/[page] icin ortak metadata; 2. sayfadan itibaren baslik/aciklama sayfa bilgisi tasir. */
export async function buildBlogListMetadata(locale: Locale, page: number): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blog' });
  const total = getPageCount(getAllPosts(locale).length);
  const title = t('metaTitle');
  const description = t('metaDescription');

  return buildPageMetadata({
    locale,
    href: blogPageHref(page),
    title: page > 1 ? t('pagination.metaTitle', { title, page }) : title,
    description:
      page > 1 ? t('pagination.metaDescription', { description, page, total }) : description,
  });
}
