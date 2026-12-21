import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import BlogCardArt from '@/components/blog-visuals/blog-card-art';
import { hasBlogArt } from '@/components/blog-visuals/art-keys';
import { formatPostDate, slugifyTag, type PostMeta } from '@/lib/blog';
import type { Href } from '@/lib/seo';
import { ARROW, waProps } from '../sections';
import { Closing, InnerShell, Label, Opening } from './shell';
import './blog.css';

type PathHref = Parameters<typeof getPathname>[0]['href'];

export const postHref = (locale: Locale, slug: string) => getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug } } });
export const tagHref = (locale: Locale, tag: string) => getPathname({ locale, href: { pathname: '/blog/tag/[tag]', params: { tag: slugifyTag(tag) } } });

/** Sayfa başına gösterilen konu sayısı; kalanı açılır listede (kapalıyken de DOM'da). */
const TOPICS_SHOWN = 9;

type Tag = { tag: string; count: number };

/** Konu süzgeci: mevcut konu işaretli, kalanlar açılır liste. Her biri gerçek bağlantı. */
async function Topics({ locale, tags, current }: { locale: Locale; tags: Tag[]; current?: string }) {
  const t = await getTranslations('v2InnerBlog');
  if (tags.length === 0) return null;
  const shown = tags.slice(0, TOPICS_SHOWN);
  const rest = tags.slice(TOPICS_SHOWN);
  const chip = ({ tag, count }: Tag) => (
    <li key={tag}>
      <a href={tagHref(locale, tag)} className="inner-blog-chip" aria-current={current === slugifyTag(tag) ? 'page' : undefined}>
        {tag} <span>{count}</span>
      </a>
    </li>
  );
  return (
    <nav className="inner-blog-topics" aria-label={t('topicsLabel')}>
      <ul>
        <li>
          <a href={getPathname({ locale, href: '/blog' })} className="inner-blog-chip" aria-current={current ? undefined : 'page'}>
            {t('all')}
          </a>
        </li>
        {shown.map(chip)}
      </ul>
      {rest.length > 0 ? (
        <details className="inner-blog-topics__more">
          <summary>{t('otherTopics', { count: rest.length })}</summary>
          <ul>{rest.map(chip)}</ul>
        </details>
      ) : null}
    </nav>
  );
}

/** Satır listesi: sahne küçük, başlık büyük. Anasayfadaki hizmet satırlarının dilinde, numarasız (yazılar sıra değil). */
export async function PostRows({ locale, posts, headingAs: Heading = 'h2' }: { locale: Locale; posts: PostMeta[]; headingAs?: 'h2' | 'h3' }) {
  const [v, wa] = await Promise.all([getTranslations('v2Blog'), waProps()]);
  return (
    <ol className="inner-blog-rows">
      {posts.map((post) => (
        <li key={post.slug} data-reveal="row" {...wa('default')}>
          <a href={postHref(locale, post.slug)} className="inner-blog-row">
            <span className="inner-blog-row__meta">
              <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
              <span>{v('readingTime', { minutes: post.readingMinutes })}</span>
            </span>
            <span className="inner-blog-row__main">
              <Heading className="inner-blog-row__title">{post.title}</Heading>
              <span className="inner-blog-row__desc">{post.description}</span>
              <span className="inner-blog-row__go">{v('readPost')} <span aria-hidden="true">{ARROW}</span></span>
            </span>
            <span className="inner-blog-row__art">{hasBlogArt(post.translationKey) ? <BlogCardArt artKey={post.translationKey} label={post.title} /> : <span className="inner-blog-row__empty" aria-hidden="true">{post.title.charAt(0)}</span>}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function pageWindow(page: number, total: number): (number | 'gap')[] {
  const wanted = new Set<number>([1, total, page - 1, page, page + 1]);
  const numbers = [...wanted].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  let previous = 0;
  for (const n of numbers) {
    if (previous && n - previous > 1) out.push('gap');
    out.push(n);
    previous = n;
  }
  return out;
}

async function Pager({ locale, page, totalPages, hrefFor }: { locale: Locale; page: number; totalPages: number; hrefFor: (n: number) => Href }) {
  if (totalPages <= 1) return null;
  const t = await getTranslations('v2Blog.pagination');
  const to = (n: number) => getPathname({ locale, href: hrefFor(n) as PathHref });
  return (
    <nav className="inner-blog-pager" aria-label={t('label')}>
      {page > 1 ? <a href={to(page - 1)} rel="prev" className="inner-blog-pager__edge">{t('prev')}</a> : <span />}
      <ul>
        {pageWindow(page, totalPages).map((item, i) =>
          item === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true"><span className="inner-blog-pager__gap">…</span></li>
          ) : item === page ? (
            <li key={item}><span className="inner-blog-pager__current" aria-current="page">{item}</span></li>
          ) : (
            <li key={item}><a href={to(item)} aria-label={t('goToPage', { page: item })}>{item}</a></li>
          ),
        )}
      </ul>
      {page < totalPages ? <a href={to(page + 1)} rel="next" className="inner-blog-pager__edge">{t('next')}</a> : <span />}
    </nav>
  );
}

export default async function BlogListPage({ page, totalPages, posts, total, tags, current, hrefFor }: {
  page: number;
  totalPages: number;
  /** Bu sayfanın yazıları (sayfalanmış). */
  posts: PostMeta[];
  /** Listedeki toplam yazı sayısı. */
  total: number;
  tags: Tag[];
  /** Etiket sayfasında: yol parçası ve okunur ad. */
  current?: { slug: string; label: string };
  hrefFor: (n: number) => Href;
}) {
  const locale = (await getLocale()) as Locale;
  const [t, v, b, wa] = await Promise.all([getTranslations('v2InnerBlog'), getTranslations('v2Blog'), getTranslations('blog'), waProps()]);
  const featured = page === 1 ? posts[0] : undefined;
  const rows = featured ? posts.slice(1) : posts;
  const heading = current?.label ?? b('title');
  const lead = current ? t('tagLead', { tag: current.label }) : v('open');

  return (
    <InnerShell page="blog">
      <Opening direct dark location="" title="" statement="" label={heading}>
        <div className={`inner-blog-open${featured ? '' : ' inner-blog-open--short'}`}>
          <div className="inner-blog-open__head">
            <p className="inner-blog-open__lead">{lead}</p>
            <p className="inner-blog-open__count">{v('postCount', { count: total })}{page > 1 ? ` · ${v('pagination.status', { page, total: totalPages })}` : ''}</p>
          </div>
          <Topics locale={locale} tags={tags} current={current?.slug} />
          {featured ? (
            <a href={postHref(locale, featured.slug)} className="inner-blog-featured" {...wa('default')}>
              <span className="inner-blog-featured__art">
                {hasBlogArt(featured.translationKey) ? <BlogCardArt artKey={featured.translationKey} label={featured.title} /> : null}
              </span>
              <span className="inner-blog-featured__text">
                <span className="inner-blog-row__meta">
                  <span>{v('latest')}</span>
                  <time dateTime={featured.date}>{formatPostDate(featured.date, locale)}</time>
                  <span>{v('readingTime', { minutes: featured.readingMinutes })}</span>
                </span>
                <h2 className="inner-blog-featured__title">{featured.title}</h2>
                <span className="inner-blog-featured__desc">{featured.description}</span>
                <span className="text-link inner-blog-featured__more">{v('readPost')} {ARROW}</span>
              </span>
            </a>
          ) : null}
        </div>
      </Opening>

      <section className="home-section inner-blog-list" data-scroll-buffer="0.7" id="posts" data-nav-compact="">
        <Label n={2}>{v('posts')}</Label>
        {rows.length > 0 ? <PostRows locale={locale} posts={rows} /> : <p className="inner-blog-empty">{v(current ? 'emptyTag' : 'empty')}</p>}
        <Pager locale={locale} page={page} totalPages={totalPages} hrefFor={hrefFor} />
      </section>

      <Closing text={t('end')} />
    </InnerShell>
  );
}
