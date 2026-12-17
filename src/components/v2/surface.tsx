import type { HTMLAttributes, ReactNode } from 'react';

export type SurfaceTone = 'dark' | 'light';

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /** Yüzey rengi: koyu (#0a0a0a) ya da kırık beyaz (#f7f6f4). Kabuk başlık/alt çubuk rengini buna göre çevirir. */
  tone?: SurfaceTone;
  as?: 'section' | 'div' | 'article' | 'header' | 'aside' | 'footer';
  /** Alt çerçeve çubuğunda gösterilen bölüm adı (sıra numarası otomatik). Verilmezse bu yüzey sayılmaz. */
  label?: string;
  /**
   * `sheet`: önceki yüzeyin üstüne yuvarlak köşeli bir tabaka gibi biner ve kaydırdıkça kenardan kenara açılır
   * (CSS scroll-driven animation; desteklemeyen tarayıcıda ve hareket azaltmada durağan tabaka).
   */
  enter?: 'sheet' | 'none';
  /** Dikey bölüm boşluğunu kaldırır (tam ekran parçalar için). */
  flush?: boolean;
  children?: ReactNode;
}

/** Tam genişlik koyu / açık bölüm. Sunucu bileşeni; içindeki tüm v2 parçaları rengini buradan alır. */
export default function Surface({
  tone = 'dark',
  as: Tag = 'section',
  label,
  enter = 'none',
  flush = false,
  className,
  children,
  ...rest
}: SurfaceProps) {
  const cls = ['v2-surface', flush ? 'v2-surface--flush' : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <Tag
      className={cls}
      data-v2-surface={tone}
      data-v2-section={label}
      data-enter={enter === 'sheet' ? 'sheet' : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
