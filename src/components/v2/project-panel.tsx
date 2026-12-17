import type { ComponentProps } from 'react';
import { Link } from '@/components/navigation/intent-link';
import ProjectThumb from './project-thumb';
import { ArrowIcon } from './icons';

type Href = ComponentProps<typeof Link>['href'];

export interface ProjectPanelProps {
  title: string;
  /** Sağ üstteki kısa künye (ör. "Web App · 2026"). */
  meta?: string;
  summary: string;
  /** Proje detay sayfası (kanonik kimlikle). */
  href?: Href;
  /** Dış bağlantı (canlı site). `href` verilmişse kullanılmaz. */
  url?: string;
  linkLabel: string;
  previews?: { desktop?: string; mobile?: string };
  kind?: string;
  /** `kind` ve `meta` arayüz dilinden farklıysa dili (çevrilmemiş data.ts metni); bkz. workKind(). */
  kindLang?: string;
  headingAs?: 'h2' | 'h3';
  /** Kart yüzeyi; yığında anasayfa gibi açık kart varsayılan. */
  tone?: 'light' | 'dark';
}

/**
 * Proje kartı (anasayfa product-panel): başlık + künye + çizgi; solda özet ve bağlantı, sağda masaüstü görüntüsü
 * (varsa telefon görüntüsü üstüne biner). CardStack içinde ya da tek başına kullanılır.
 */
export default function ProjectPanel({ title, meta, summary, href, url, linkLabel, previews, kind, kindLang, headingAs = 'h3', tone = 'light' }: ProjectPanelProps) {
  const Heading = headingAs;
  return (
    <article className="v2-panel" data-v2-surface={tone}>
      <header className="v2-panel__head">
        <Heading className="v2-panel__name">{title}</Heading>
        {meta ? <span className="v2-panel__meta v2-label" lang={kindLang}>{meta}</span> : null}
      </header>
      <div className="v2-panel__body">
        <div className="v2-panel__info">
          <p className="v2-panel__text">{summary}</p>
          {href ? (
            <Link href={href} className="v2-link v2-panel__link">
              {linkLabel} <ArrowIcon />
            </Link>
          ) : url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="v2-link v2-panel__link">
              {linkLabel} <ArrowIcon />
            </a>
          ) : null}
        </div>
        <div className="v2-panel__media">
          <ProjectThumb title={title} kind={kind} kindLang={kindLang} src={previews?.desktop} sizes="(max-width: 900px) 100vw, 56vw" />
          {previews?.desktop && previews.mobile ? (
            <ProjectThumb title={title} src={previews.mobile} variant="mobile" className="v2-panel__phone" sizes="160px" />
          ) : null}
        </div>
      </div>
    </article>
  );
}
