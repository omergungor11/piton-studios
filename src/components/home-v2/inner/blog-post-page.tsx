import { getLocale, getTranslations } from 'next-intl/server';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import BlogToc from '@/components/blog-toc';
import BlogCardArt from '@/components/blog-visuals/blog-card-art';
import { hasBlogArt } from '@/components/blog-visuals/art-keys';
import BlogHeroArt from '@/components/blog-visuals/blog-hero-art';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { formatPostDate, type Heading, type Post, type PostMeta } from '@/lib/blog';
import { ARROW, waProps } from '../sections';
import { PostRows, postHref, tagHref } from './blog-list-page';
import { Closing, InnerShell, Label } from './shell';
import './blog.css';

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

export default async function BlogPostPage({ post, headings, next, related }: {
  post: Post;
  /** İçindekiler: yazı başlıkları + kaynaklar + SSS. */
  headings: Heading[];
  next?: PostMeta;
  related: PostMeta[];
}) {
  const locale = (await getLocale()) as Locale;
  const [v, t, b, wa] = await Promise.all([getTranslations('v2Blog'), getTranslations('v2InnerBlog'), getTranslations('blog'), waProps()]);
  const showUpdated = post.updated && post.updated !== post.date;

  return (
    <InnerShell page="blog-post">
      <section className="home-section home-about home-about--direct surface-white inner-blog-head" data-surface-layer="silk" data-bend="0" id="about" data-section-label={b('title')} {...wa('about')}>
        <div className="about__pin about__pin--stage">
          <Label n={1}>{b('title')}</Label>
          <a href={getPathname({ locale, href: '/blog' })} className="text-link inner-blog-back">
            <span aria-hidden="true">←</span> {v('back')}
          </a>
          <div className="inner-blog-head__grid">
            <div className="inner-blog-head__text">
              <h1 className="inner-blog-head__title">{post.title}</h1>
              <p className="inner-blog-head__desc">{post.description}</p>
              <p className="inner-blog-head__meta" aria-label={t('meta')}>
                <span>{post.author}</span>
                <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
                <span>{v('readingTime', { minutes: post.readingMinutes })}</span>
                {showUpdated ? (
                  <span>
                    {v('updated')}: <time dateTime={post.updated}>{formatPostDate(post.updated as string, locale)}</time>
                  </span>
                ) : null}
              </p>
              {post.tags.length > 0 ? (
                <ul className="inner-blog-tags">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <a href={tagHref(locale, tag)} className="inner-blog-chip">{tag}</a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div className="inner-blog-head__art">
              <BlogHeroArt artKey={post.translationKey} label={post.title} />
            </div>
          </div>
        </div>
      </section>

      <article className="home-section surface-white inner-blog-article" data-surface-shader="silk" data-nav-compact="" id="article" aria-label={v('article')}>
        <div className="inner-blog-article__grid">
          <BlogToc title={v('toc')} headings={headings} />
          <div className="inner-blog-article__main">
            <div className="inner-blog-prose">
              <MDXRemote source={post.content} options={mdxOptions} components={mdxComponents} />
              {post.sources && post.sources.length > 0 ? (
                <section aria-labelledby="blog-sources">
                  <h2 id="blog-sources">{v('sources')}</h2>
                  <ol>
                    {post.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </div>

            {post.faq && post.faq.length > 0 ? (
              <section className="inner-blog-faq" aria-labelledby="sss">
                <h2 id="sss">{v('faq')}</h2>
                <div className="inner-blog-faq__list">
                  {post.faq.map((item) => (
                    <details key={item.q} className="inner-blog-faq__item">
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </article>

      {next || related.length > 0 ? (
        <section className="home-section inner-blog-list inner-blog-more" id="more" data-nav-compact="">
          <Label n={2}>{v('related')}</Label>
          {next ? (
            <a href={postHref(locale, next.slug)} className="inner-blog-next">
              <span className="inner-blog-next__text">
                <span className="inner-blog-next__label">{t('readNext')}</span>
                <span className="inner-blog-next__title">{next.title}</span>
                <span className="text-link">{v('readPost')} {ARROW}</span>
              </span>
              {hasBlogArt(next.translationKey) ? (
                <span className="inner-blog-next__art"><BlogCardArt artKey={next.translationKey} label={next.title} /></span>
              ) : null}
            </a>
          ) : null}
          {related.length > 0 ? <PostRows locale={locale} posts={related} /> : null}
        </section>
      ) : null}

      <Closing text={t('end')} />
    </InnerShell>
  );
}
