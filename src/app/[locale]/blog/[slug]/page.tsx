import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import JsonLd from '@/components/json-ld';
import BlogPostView from '@/components/home-v2/inner/blog-post-page';
import {
  getPost,
  getAllPostParams,
  getAllPosts,
  getTranslations as getPostTranslations,
} from '@/lib/blog';
import {
  buildPageMetadata,
  absoluteUrl,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  organizationJsonLd,
  faqJsonLd,
} from '@/lib/seo';
import { SITE_URL, locales, defaultLocale, type Locale } from '@/lib/site';

const NAMESPACES = ['common', 'homeV2', 'v2Inner'] as const;

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return getAllPostParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(locale as Locale, slug);
  if (!post) return { title: 'Not Found' };

  const base = buildPageMetadata({
    ownOgImage: true,
    locale: locale as Locale,
    href: { pathname: '/blog/[slug]', params: { slug } },
    title: post.title,
    description: post.description,
    image: post.cover ? `${SITE_URL}${post.cover}` : undefined,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    tags: post.tags,
  });

  // hreflang: bir yazinin karsiligi her dilde olmayabilir — yalnizca var olan diller listelenir.
  const translations = getPostTranslations(post.translationKey);
  const languages: Record<string, string> = {};
  for (const l of locales) {
    const translated = translations[l];
    if (translated) {
      languages[l] = absoluteUrl(l, { pathname: '/blog/[slug]', params: { slug: translated } });
    }
  }
  const fallback = translations[defaultLocale] ?? slug;
  languages['x-default'] = absoluteUrl(defaultLocale, {
    pathname: '/blog/[slug]',
    params: { slug: fallback },
  });

  return {
    ...base,
    alternates: {
      canonical: absoluteUrl(locale as Locale, { pathname: '/blog/[slug]', params: { slug } }),
      languages,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPost(locale as Locale, slug);
  if (!post) notFound();

  const t = await getTranslations('blog');
  const v = await getTranslations('v2Blog');
  const messages = await getMessages();
  const url = absoluteUrl(locale as Locale, { pathname: '/blog/[slug]', params: { slug } });
  const sourcesTitle = v('sources');
  const headings = [
    ...post.headings,
    ...(post.sources?.length ? [{ depth: 2 as const, id: 'blog-sources', text: sourcesTitle }] : []),
    ...(post.faq?.length ? [{ depth: 2 as const, id: 'sss', text: v('faq') }] : []),
  ];

  // Sıradaki yazı: listede bir sonraki (en eskide en yeniye döner). İlgili yazılar: ortak etiket sayısına göre, en fazla 3.
  const all = getAllPosts(locale as Locale);
  const at = all.findIndex((p) => p.slug === post.slug);
  const next = all.length > 1 ? all[(at + 1) % all.length] : undefined;
  const related = all
    .filter((p) => p.slug !== post.slug && p.slug !== next?.slug)
    .map((p) => ({ post: p, shared: p.tags.filter((tag) => post.tags.includes(tag)).length }))
    .filter((p) => p.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map((p) => p.post);

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={[
          organizationJsonLd(),
          blogPostingJsonLd({
            title: post.title,
            description: post.description,
            url,
            datePublished: post.date,
            dateModified: post.updated,
            image: post.cover ? `${SITE_URL}${post.cover}` : `${url}/opengraph-image`,
            author: post.author,
            tags: post.tags,
            locale: locale as Locale,
            readingMinutes: post.readingMinutes,
            sources: post.sources,
          }),
          breadcrumbJsonLd([
            { name: 'Piton', url: absoluteUrl(locale as Locale, '/') },
            { name: t('title'), url: absoluteUrl(locale as Locale, '/blog') },
            { name: post.title, url },
          ]),
          ...(post.faq ? [faqJsonLd(post.faq, { id: `${url}#sss`, inLanguage: locale as Locale })].filter((x) => x !== null) : []),
        ]}
      />

      <BlogPostView post={post} headings={headings} next={next} related={related} />
    </NextIntlClientProvider>
  );
}
