import type { ReactNode } from 'react';
import SplitHeading from './split-heading';

export interface StatementHeroProps {
  /** Büyük cümle (sol alt). Sayfanın h1'i olarak render edilir (`as` ile değiştirilebilir). */
  title: string;
  as?: 'h1' | 'h2' | 'p';
  /** Cümlenin üstünde küçük etiket (ör. "Hizmetler", "Lefkoşa · KKTC"). İsteğe bağlı; her sayfada kullanmayın. */
  kicker?: string;
  /** Sağ alttaki sakin bilgi (kısa paragraf, künye, bağlantı). */
  meta?: ReactNode;
  /** `lg`: tek cümlelik açılışlar; `md`: uzun cümleler için bir kademe küçük. */
  size?: 'lg' | 'md';
  /** Arka plan katmanı (görsel, Lens, SVG sahne). Okunabilirlik için alt kısma koyu geçiş eklenir. */
  media?: ReactNode;
  /** Alt çerçeve çubuğundaki bölüm adı. */
  label?: string;
  /** Cümlenin altındaki eylemler (düğmeler). */
  children?: ReactNode;
  className?: string;
}

/**
 * Sayfa açılışı: tam ekran koyu yüzey, sol altta büyük cümle, sağ altta sakin künye (anasayfa hero--statement).
 * Sunucu bileşeni; başlık saf CSS ile kelime kelime yükselir.
 */
export default function StatementHero({ title, as = 'h1', kicker, meta, size = 'lg', media, label, children, className }: StatementHeroProps) {
  return (
    <section
      className={`v2-hero ${media ? 'v2-hero--media' : ''} ${className ?? ''}`.trim()}
      data-v2-surface="dark"
      data-v2-section={label}
    >
      {media ? (
        <div className="v2-hero__media" aria-hidden="true">
          {media}
        </div>
      ) : null}
      <div className="v2-hero__main">
        {kicker ? <p className="v2-label v2-hero__kicker">{kicker}</p> : null}
        <SplitHeading as={as} text={title} size={size === 'lg' ? 'display-lg' : 'display'} hero className="v2-hero__title" />
        {children ? <div className="v2-hero__actions">{children}</div> : null}
      </div>
      {meta ? <div className="v2-hero__meta">{meta}</div> : null}
    </section>
  );
}
