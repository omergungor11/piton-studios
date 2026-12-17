import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import BlogHeroArt from '@/components/blog-visuals/blog-hero-art';
import { hasBlogArt } from '@/components/blog-visuals/art-keys';
import { ArrowIcon } from '@/components/v2/icons';
import { formatPostDate, type PostMeta } from '@/lib/blog';
import type { Locale } from '@/lib/site';

/** Listenin ilk sayfasında son yazı: büyük sahne + başlık. */
export default async function FeaturedPost({ post, locale }: { post: PostMeta; locale: Locale }) {
  const t = await getTranslations('v2Blog');
  const art = hasBlogArt(post.translationKey);
  return (
    <article className={`v2-blog-featured${art ? '' : ' v2-blog-featured--plain'}`}>
      <Link href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }} className="v2-blog-featured__link">
        {art && <BlogHeroArt artKey={post.translationKey} label={post.title} />}
        <div className="v2-blog-featured__text">
          <p className="v2-blog-featured__meta v2-muted">
            <span>{t('latest')}</span>
            <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
            <span>{t('readingTime', { minutes: post.readingMinutes })}</span>
          </p>
          <h2 className="v2-blog-featured__title">{post.title}</h2>
          <p className="v2-blog-featured__desc v2-muted">{post.description}</p>
          <span className="v2-blog-featured__cta v2-button v2-button--ghost">
            {t('readPost')} <ArrowIcon />
          </span>
        </div>
      </Link>
    </article>
  );
}
