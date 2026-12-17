'use client';

import { useEffect, useRef, useState, type ReactElement } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';

export interface WallItem {
  slug: string;
  title: string;
  src: string;
}

interface ProjectsWallProps {
  /** Her sıra için ayrı proje listesi (sunucuda dağıtılır). */
  rows: readonly (readonly WallItem[])[];
}

const DURATIONS = [150, 190, 170];

/**
 * Açılış duvarı: gerçek ekran görüntülerinden sıralar, sıra başına farklı yön ve hız. Yalnız transform.
 * Kopya set aria-hidden ve odaklanamaz. Durdurma: görünür düğme (WCAG 2.2.2), imleç üstündeyken,
 * ekran dışındayken. Hareket azaltmada akış yok, kopya gizli.
 */
export default function ProjectsWall({ rows }: ProjectsWallProps): ReactElement {
  const t = useTranslations('v2Projects');
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="v2-projects-wall"
      data-paused={paused ? '' : undefined}
      data-offscreen={visible ? undefined : ''}
      role="group"
      aria-label={t('wallLabel')}
    >
      {rows.map((items, r) => (
        <div className="v2-projects-wall__row" key={r}>
          <div
            className="v2-projects-wall__track"
            data-dir={r % 2 === 0 ? 'left' : 'right'}
            style={{ animationDuration: `${DURATIONS[r % DURATIONS.length]}s` }}
          >
            {[0, 1].map((copy) =>
              items.map((item) => (
                <Link
                  key={`${copy}-${item.slug}`}
                  href={{ pathname: '/projects/[slug]', params: { slug: item.slug } }}
                  className="v2-projects-wall__item"
                  aria-hidden={copy === 1 ? true : undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  data-copy={copy === 1 ? '' : undefined}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 200px, 280px"
                    className="v2-projects-wall__img"
                  />
                  <span className="v2-visually-hidden">{item.title}</span>
                </Link>
              ))
            )}
          </div>
        </div>
      ))}
      <button
        type="button"
        className="v2-projects-wall__toggle"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
          {paused ? <path d="M3 1.5v11l9-5.5z" /> : <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" />}
        </svg>
        {paused ? t('resume') : t('pause')}
      </button>
    </div>
  );
}
