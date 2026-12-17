import '@/styles/v2/pages/blog.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import { Link } from '@/components/navigation/intent-link';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import Surface from '@/components/v2/surface';
import SplitHeading from '@/components/v2/split-heading';
import TopicBar from '@/components/v2-blog/topic-bar';
import BlogPostList from '@/components/blog-post-list';
import BlogPagination from '@/components/blog-pagination';
import {
  getAllTags,
  getPageCount,
  getPostsByTag,
  paginatePosts,
  slugifyTag,
} from '@/lib/blog';
import { blogTagPageHref } from '@/lib/blog-links';
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, clampText } from '@/lib/seo';
import type { Locale } from '@/lib/site';

const NAMESPACES = ['common'] as const;

/** Slug'lastirilmis etiketten okunabilir orijinal etikete geri doner. */
export function displayTag(locale: Locale, tagSlug: string): string | undefined {
  return getAllTags(locale).find(({ tag }) => slugifyTag(tag) === tagSlug)?.tag;
}

/** Etiketin toplam sayfa sayisi. */
export function tagPageCount(locale: Locale, tag: string): number {
  return getPageCount(getPostsByTag(locale, tag).length);
}

/** Etiket listesinin tum sayfalarinda ortak govde. */
export default async function BlogTagView({
  locale,
  tag,
  page,
  label,
}: {
  locale: Locale;
  tag: string;
  page: number;
  label: string;
}) {
  const t = await getTranslations('blog');
  const v = await getTranslations('v2Blog');
  const messages = await getMessages();

  const allPosts = getPostsByTag(locale, tag);
  const totalPages = getPageCount(allPosts.length);
  const posts = paginatePosts(allPosts, page);

  const url = absoluteUrl(locale, blogTagPageHref(tag, page));
  const prevUrl = page > 1 ? absoluteUrl(locale, blogTagPageHref(tag, page - 1)) : undefined;
  const nextUrl = page < totalPages ? absoluteUrl(locale, blogTagPageHref(tag, page + 1)) : undefined;

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      {/* React 19 <link> etiketlerini <head>'e tasir — sayfalanmis liste iliskisi. */}
      {prevUrl && <link rel="prev" href={prevUrl} />}
      {nextUrl && <link rel="next" href={nextUrl} />}

      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Piton', url: absoluteUrl(locale, '/') },
          { name: t('title'), url: absoluteUrl(locale, '/blog') },
          { name: label, url: absoluteUrl(locale, blogTagPageHref(tag, 1)) },
          ...(page > 1
            ? [{ name: t('pagination.status', { page, total: totalPages }), url }]
            : []),
        ])}
      />

      <PageShell bare>
        <Surface tone="dark" label={v('topic')} className="v2-blog-open v2-blog-open--topic">
          <div className="v2-blog-open__head">
            <Link href="/blog" className="v2-blog-back">
              <span aria-hidden="true">←</span> {v('allPosts')}
            </Link>
            <SplitHeading as="h1" hero size="display" text={label} />
            <p className="v2-blog-open__count v2-muted">{v('postCount', { count: allPosts.length })}</p>
          </div>
        </Surface>

        <Surface tone="light" enter="sheet" label={v('posts')} className="v2-blog-index">
          <TopicBar tags={getAllTags(locale)} current={tag} />
          <BlogPostList posts={posts} locale={locale} emptyKey="emptyTag" />
          <BlogPagination page={page} totalPages={totalPages} hrefFor={(n) => blogTagPageHref(tag, n)} />
        </Surface>
      </PageShell>
    </NextIntlClientProvider>
  );
}

/** Etiket sayfalarinin ortak metadata'si. Etiketler dile ozgu → hreflang yerine yalnizca canonical. */
export async function buildTagMetadata(
  locale: Locale,
  tag: string,
  page: number,
  label: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blog' });
  const subtitle = t('tagPageSubtitle', { tag: label });
  const allPosts = getPostsByTag(locale, tag);
  const totalPages = getPageCount(allPosts.length);
  const titles = paginatePosts(allPosts, page).map((post) => post.title);
  const description = `${subtitle}: ${titles.join(' · ')}`;

  return buildPageMetadata({
    locale,
    href: blogTagPageHref(tag, page),
    title: page > 1 ? t('pagination.metaTitle', { title: subtitle, page }) : subtitle,
    description: clampText(
      page > 1 ? t('pagination.metaDescription', { description, page, total: totalPages }) : description
    ),
    // Etiketler dile ozgu; ayni slug diger dillerde yok, hreflang yanlis sayfalari gosteriyordu.
    selfOnlyAlternates: true,
  });
}
