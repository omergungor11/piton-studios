import '@/styles/v2/pages/blog.css';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import { pickMessages } from '@/lib/pick-messages';
import { Link } from '@/components/navigation/intent-link';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import BlogToc from '@/components/blog-toc';
import BlogHeroArt from '@/components/blog-visuals/blog-hero-art';
import Surface from '@/components/v2/surface';
import ClosingBlock from '@/components/v2/closing-block';
import PostRows from '@/components/blog-post-list';
import { mdxComponents } from '@/components/mdx/mdx-components';
import {
  getPost,
  getAllPostParams,
  getAllPosts,
  getTranslations as getPostTranslations,
  slugifyTag,
  formatPostDate,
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

const NAMESPACES = ['common'] as const;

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

const mdxOptions: MDXRemoteProps['options'] = {
  // next-mdx-remote varsayilan olarak MDX icindeki tum JS ifadelerini siler — bu, prop
  // olarak veri alan component'leri (grafikler, ozet kutulari) bosaltiyordu. Icerik kendi
  // repomuzda, kullanici girdisi degil; blockDangerousJS acik kaliyor.
  blockJS: false,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, { theme: 'github-dark-dimmed', keepBackground: false }],
    ],
  },
};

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

      <PageShell bare>
        <Surface tone="dark" label={t('title')} className="v2-blog-post-head">
          <Link href="/blog" className="v2-blog-back">
            <span aria-hidden="true">←</span> {v('back')}
          </Link>
          <h1 className="v2-blog-post-title">{post.title}</h1>
          <p className="v2-blog-post-desc v2-muted">{post.description}</p>
          <p className="v2-blog-post-meta v2-muted">
            <span>{post.author}</span>
            <time dateTime={post.date}>{formatPostDate(post.date, locale as Locale)}</time>
            <span>{v('readingTime', { minutes: post.readingMinutes })}</span>
            {post.updated && post.updated !== post.date && (
              <span>
                {v('updated')}: <time dateTime={post.updated}>{formatPostDate(post.updated, locale as Locale)}</time>
              </span>
            )}
          </p>
          {post.tags.length > 0 && (
            <ul className="v2-blog-post-tags">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link href={{ pathname: '/blog/tag/[tag]', params: { tag: slugifyTag(tag) } }} className="v2-blog-topic">
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {/* Hero sahnesi (translationKey basina); sahnesi olmayan yazida null doner. */}
          <BlogHeroArt artKey={post.translationKey} label={post.title} />
        </Surface>

        <Surface tone="light" enter="sheet" as="article" label={v('article')} className="v2-blog-article">
          <div className="v2-blog-article__grid">
            <BlogToc title={v('toc')} headings={headings} />

            <div className="v2-blog-article__main">
              <div className="v2-blog-prose">
                <MDXRemote source={post.content} options={mdxOptions} components={mdxComponents} />
                {post.sources && post.sources.length > 0 && (
                  <section aria-labelledby="blog-sources">
                    <h2 id="blog-sources">{sourcesTitle}</h2>
                    <ol>
                      {post.sources.map((source) => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>

              {post.faq && post.faq.length > 0 && (
                <section className="v2-blog-faq" aria-labelledby="sss">
                  <h2 className="v2-blog-faq__title" id="sss">{v('faq')}</h2>
                  <dl className="v2-blog-faq__list">
                    {post.faq.map((item) => (
                      <div className="v2-blog-faq__item" key={item.q}>
                        <dt>{item.q}</dt>
                        <dd>{item.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {related.length > 0 && (
                <aside className="v2-blog-related" aria-labelledby="blog-related">
                  <h2 className="v2-blog-related__title" id="blog-related">{v('related')}</h2>
                  <PostRows posts={related} locale={locale as Locale} headingAs="h3" />
                </aside>
              )}
            </div>
          </div>
        </Surface>

        <ClosingBlock
          tone="dark"
          next={
            next
              ? {
                  href: { pathname: '/blog/[slug]', params: { slug: next.slug } },
                  title: next.title,
                  label: v('nextPost'),
                  kind: next.tags[0],
                  kindLang: locale,
                }
              : undefined
          }
        />
      </PageShell>
    </NextIntlClientProvider>
  );
}
