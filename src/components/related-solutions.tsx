import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import { ArrowIcon } from '@/components/v2/icons';
import '@/styles/v2/pages/services.css';

export interface RelatedSolution {
  slug: string;
  title: string;
}

interface Props {
  /** Sunucuda çözülmüş çözüm başlıkları (solutionItems.{slug}.title). */
  items: RelatedSolution[];
  className?: string;
}

/** Hizmet, proje ve sektör sayfalarından çözüm sayfalarına iç link bloğu (site-v2 dili; renkler yüzeyden gelir). */
export default function RelatedSolutions({ items, className = '' }: Props) {
  const t = useTranslations('common');
  if (items.length === 0) return null;

  return (
    <section className={`v2-services__solutions ${className}`.trim()}>
      <h2 className="v2-title">{t('relatedSolutions')}</h2>
      <ul>
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={{ pathname: '/solutions/[slug]', params: { slug: s.slug } }} className="v2-services__solution-link">
              <span>{s.title}</span>
              <ArrowIcon />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
