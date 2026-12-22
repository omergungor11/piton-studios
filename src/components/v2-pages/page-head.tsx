import '@/styles/v2/pages/pages.css';
import type { ReactNode } from 'react';
import Surface from '@/components/v2/surface';
import SplitHeading from '@/components/v2/split-heading';

export interface PageHeadProps {
  title: string;
  lead?: string;
  /** Başlığın altında (arama, kısa gezinti vb.). */
  children?: ReactNode;
  /** Alt çerçeve çubuğundaki bölüm adı. */
  label?: string;
  /** Başlık yanında üstte küçük bağlam (ör. üst sayfaya dönüş). */
  crumb?: ReactNode;
  size?: 'display' | 'heading';
  leadClassName?: string;
}

/** Tam ekran olmayan koyu açılış: formu, aramayı ya da listeyi hemen göstermesi gereken sayfalar için. */
export default function PageHead({ title, lead, children, label, crumb, size = 'display', leadClassName }: PageHeadProps) {
  return (
    <Surface tone="dark" label={label} className="v2-pages-head">
      {crumb ? <div className="v2-pages-head__crumb">{crumb}</div> : null}
      <SplitHeading as="h1" hero size={size} text={title} className="v2-pages-head__title" />
      {lead ? <p className={`v2-lead v2-muted v2-pages-head__lead ${leadClassName ?? ''}`.trim()}>{lead}</p> : null}
      {children}
    </Surface>
  );
}
