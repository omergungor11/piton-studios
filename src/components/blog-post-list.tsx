import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import { ArrowIcon } from '@/components/v2/icons';
import { formatPostDate, type PostMeta } from '@/lib/blog';
import type { Locale } from '@/lib/site';

type Props = {
  posts: PostMeta[];
  locale: Locale;
  /** Liste bossa gösterilecek metnin `v2Blog` anahtarı. */
  emptyKey?: 'empty' | 'emptyTag';
  /** Satır başlığının seviyesi; bir h2'nin altında kullanılınca h3. */
  headingAs?: 'h2' | 'h3';
};

/** Blog ve konu listelerinin ortak dizini: tarih, başlık, açıklama, okuma süresi. Sade satırlar, kart yok. */
export default async function BlogPostList({ posts, locale, emptyKey = 'empty', headingAs: Heading = 'h2' }: Props) {
  const t = await getTranslations('v2Blog');

  if (posts.length === 0) return <p className="v2-blog-empty v2-muted">{t(emptyKey)}</p>;

  return (
    <ol className="v2-blog-list">
      {posts.map((post) => (
        <li key={post.slug} className="v2-blog-row">
          <Link href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }} className="v2-blog-row__link">
            <time className="v2-blog-row__date v2-muted" dateTime={post.date}>
              {formatPostDate(post.date, locale)}
            </time>
            <span className="v2-blog-row__text">
              <Heading className="v2-blog-row__title">{post.title}</Heading>
              <span className="v2-blog-row__desc v2-muted">{post.description}</span>
            </span>
            <span className="v2-blog-row__side v2-muted">
              {t('readingTime', { minutes: post.readingMinutes })}
              <ArrowIcon size={20} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
