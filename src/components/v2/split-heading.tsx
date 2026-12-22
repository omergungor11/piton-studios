import SplitWords from '@/components/motion/split-words';

type Segment = string | { text: string; className: string };

export interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Düz metin ya da `segments` (sönük bölüm için `muted('...')`). */
  text?: string;
  segments?: Segment[];
  /** Tip ölçeği: display (92px), heading (64px), title (40px). */
  size?: 'display-lg' | 'display' | 'heading' | 'title';
  /** Ekranın üstündeki başlık: saf CSS ile açılışta oynar (LCP'yi beklemez). */
  hero?: boolean;
  /** ms; aynı bölümdeki diğer öğelerle sıralamak için. */
  delay?: number;
  id?: string;
  className?: string;
}

/** Başlığın sönük (gri) kısmı: anasayfadaki "h2 span" dili. */
export const muted = (text: string): Segment => ({ text, className: 'v2-muted' });

/**
 * Kelime kelime maskeli yükselen başlık (motion/split-words üzerine v2 tip ölçeği). Metin DOM'da gerçek metindir.
 * Sunucu ve istemci bileşeninde kullanılabilir.
 */
export default function SplitHeading({ as = 'h2', text, segments, size = 'heading', hero, delay, id, className }: SplitHeadingProps) {
  const sizeClass = size === 'display-lg' ? 'v2-display v2-display--lg' : `v2-${size}`;
  return (
    <SplitWords
      as={as}
      text={text}
      segments={segments}
      hero={hero}
      delay={delay}
      id={id}
      className={`${sizeClass} ${className ?? ''}`.trim()}
    />
  );
}
