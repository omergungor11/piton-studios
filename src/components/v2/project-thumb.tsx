import Image from 'next/image';
import { MarkIcon } from './icons';

export interface ProjectThumbProps {
  /** Proje adı: boş durumda tipografik kapak olur. */
  title: string;
  /** previews.desktop ya da previews.mobile; yoksa tasarlanmış boş durum. */
  src?: string;
  /** Kategori (works.<slug>.kind): boş durumda üstte küçük satır. */
  kind?: string;
  /** `kind` arayüz dilinden farklıysa (çevrilmemiş data.ts metni) dili; bkz. workKind(). */
  kindLang?: string;
  variant?: 'desktop' | 'mobile';
  /** Alt metin. Boş bırakılırsa görsel dekoratif sayılır (başlık zaten yanında yazıyorsa doğru seçim). */
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Slug'dan bağımsız, başlıktan türeyen kararlı ton (0-2): boş kapaklar yan yana tekdüze durmasın. */
function toneOf(title: string) {
  let h = 0;
  for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) >>> 0;
  return h % 3;
}

/**
 * Proje küçük görseli (16:9 masaüstü ya da 430:928 telefon). Ekran görüntüsü olmayan projeler için tipografik
 * kapak: proje adı kutuyu dolduracak büyüklükte (container query), üstte kategori, köşede işaret.
 * Sunucu ve istemci bileşeninde kullanılabilir (hook yok).
 */
export default function ProjectThumb({ title, src, kind, kindLang, variant = 'desktop', alt = '', sizes, priority, className }: ProjectThumbProps) {
  const cls = `v2-thumb v2-thumb--${variant} ${className ?? ''}`.trim();
  if (src) {
    return (
      <div className={cls}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? (variant === 'mobile' ? '(max-width: 900px) 40vw, 240px' : '(max-width: 900px) 100vw, 50vw')}
          priority={priority}
          className="v2-thumb__img"
        />
      </div>
    );
  }
  return (
    <div
      className={`${cls} v2-thumb--empty`}
      data-tone={toneOf(title)}
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
    >
      {/* İç sarmalayıcı: cqi birimleri kendi kutusunda değil, .v2-thumb container'ında çözülsün diye. */}
      <span className="v2-thumb__inner">
        {kind ? <span className="v2-thumb__kind v2-label" lang={kindLang}>{kind}</span> : null}
        <MarkIcon className="v2-thumb__mark" />
        <span className="v2-thumb__title">{title}</span>
      </span>
    </div>
  );
}
