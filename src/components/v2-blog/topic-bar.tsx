import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import { slugifyTag } from '@/lib/blog';

const SHORT = 6;

/** Kısa konu seçkisi + hepsini açan liste. Kapalıyken de tüm bağlantılar DOM'da durur. */
export default async function TopicBar({ tags, current }: { tags: { tag: string; count: number }[]; current?: string }) {
  if (tags.length === 0) return null;
  const t = await getTranslations('v2Blog');
  const head = tags.slice(0, SHORT);
  const rest = tags.slice(SHORT);

  const pill = ({ tag, count }: { tag: string; count: number }) => (
    <li key={tag}>
      <Link
        href={{ pathname: '/blog/tag/[tag]', params: { tag: slugifyTag(tag) } }}
        className="v2-blog-topic"
        aria-current={current && slugifyTag(tag) === current ? 'page' : undefined}
      >
        {tag} <span className="v2-blog-topic__count">{count}</span>
      </Link>
    </li>
  );

  return (
    <nav className="v2-blog-topics" aria-label={t('topics')}>
      <ul className="v2-blog-topics__list">{head.map(pill)}</ul>
      {rest.length > 0 && (
        <details className="v2-blog-topics__all">
          <summary className="v2-blog-topics__summary">{t('allTopics', { count: tags.length })}</summary>
          <ul className="v2-blog-topics__list">{rest.map(pill)}</ul>
        </details>
      )}
    </nav>
  );
}
