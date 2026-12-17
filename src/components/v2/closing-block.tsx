import type { ComponentProps } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import Surface from './surface';
import ProjectThumb from './project-thumb';
import { ArrowIcon, WhatsAppIcon } from './icons';
import { WHATSAPP_URL } from './contact';

type Href = ComponentProps<typeof Link>['href'];

export interface ClosingNext {
  href: Href;
  title: string;
  /** Üstteki küçük etiket; verilmezse "Sıradaki". */
  label?: string;
  kind?: string;
  kindLang?: string;
  /** previews.desktop; yoksa tipografik kapak. */
  image?: string;
}

export interface ClosingBlockProps {
  /** Sıradaki proje / hizmet / yazı. Verilmezse yalnız iletişim kısmı. */
  next?: ClosingNext;
  /** İletişim başlığı ve metni; verilmezse genel metin (v2.kit). */
  title?: string;
  text?: string;
  tone?: 'dark' | 'light';
}

/**
 * İç sayfaların kapanışı: solda iletişim çağrısı (form sayfası + WhatsApp), sağda sıradaki iş.
 * Footer hemen altında büyük e-postayı zaten gösterdiği için burada e-posta tekrar edilmez.
 * Sunucu ve istemci bileşeninde kullanılabilir.
 */
export default function ClosingBlock({ next, title, text, tone = 'light' }: ClosingBlockProps) {
  const t = useTranslations('v2.kit');
  const tc = useTranslations('common');
  return (
    <Surface tone={tone} label={tc('contact')} enter="sheet" className="v2-closing">
      <div className="v2-closing__contact">
        <h2 className="v2-heading">{title ?? t('contactTitle')}</h2>
        <p className="v2-lead v2-muted">{text ?? t('contactText')}</p>
        <div className="v2-closing__actions">
          <Link href="/contact" className="v2-button">
            {t('contactCta')} <ArrowIcon />
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="v2-button v2-button--ghost">
            <WhatsAppIcon /> {t('whatsappCta')}
          </a>
        </div>
      </div>
      {next ? (
        <Link href={next.href} className="v2-closing__next">
          <span className="v2-label v2-muted">{next.label ?? t('next')}</span>
          <span className="v2-closing__next-title">
            {next.title} <ArrowIcon size={28} />
          </span>
          <ProjectThumb title={next.title} kind={next.kind} kindLang={next.kindLang} src={next.image} sizes="(max-width: 900px) 100vw, 40vw" />
        </Link>
      ) : null}
    </Surface>
  );
}
