'use client';

import { useCallback, useRef, useState, type FocusEvent, type PointerEvent, type ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import ProjectThumb from '@/components/v2/project-thumb';
import { ArrowIcon } from '@/components/v2/icons';
import type { AreaKey } from '@/lib/studio-stats';

export interface DirectoryRow {
  slug: string;
  title: string;
  kind: string;
  kindLang?: string;
  year: string;
  preview?: string;
  areas: readonly AreaKey[];
}

export interface DirectoryArea {
  key: AreaKey;
  label: string;
  count: number;
}

interface ProjectsDirectoryProps {
  rows: readonly DirectoryRow[];
  areas: readonly DirectoryArea[];
}

const PEEK_W = 360;
const PEEK_H = 203;

/**
 * Tüm projelerin dizini. Bütün bağlantılar ilk HTML'de durur; filtre satırı silmez, `hidden` verir.
 * İnce imleçte satırın üstüne gelince görüntü imleci izler; dokunmatikte küçük görüntü satırda durur.
 */
export default function ProjectsDirectory({ rows, areas }: ProjectsDirectoryProps): ReactElement {
  const t = useTranslations('v2Projects');
  const tp = useTranslations('projectsPage');
  const [area, setArea] = useState<AreaKey | 'all'>('all');
  const [peek, setPeek] = useState<DirectoryRow | null>(null);
  const peekRef = useRef<HTMLDivElement>(null);

  const visibleCount = area === 'all' ? rows.length : rows.filter((r) => r.areas.includes(area)).length;

  const move = useCallback((x: number, y: number) => {
    const el = peekRef.current;
    if (!el) return;
    const px = Math.max(16, Math.min(x + 28, window.innerWidth - PEEK_W - 16));
    const py = Math.max(16, Math.min(y - PEEK_H / 2, window.innerHeight - PEEK_H - 16));
    el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
  }, []);

  const rowOf = (target: EventTarget): DirectoryRow | null => {
    const slug = (target as HTMLElement).closest<HTMLElement>('[data-slug]')?.dataset.slug;
    return rows.find((r) => r.slug === slug) ?? null;
  };

  const onMove = (e: PointerEvent<HTMLUListElement>): void => {
    if (e.pointerType !== 'mouse') return;
    const row = rowOf(e.target);
    if (!row) return;
    move(e.clientX, e.clientY);
    setPeek((cur) => (cur?.slug === row.slug ? cur : row));
  };

  const onFocus = (e: FocusEvent<HTMLUListElement>): void => {
    const row = rowOf(e.target);
    if (!row) return;
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    move(rect.right - PEEK_W - 120, rect.top + rect.height / 2);
    setPeek(row);
  };

  return (
    <div className="v2-projects-dir">
      <div className="v2-projects-dir__head">
        <div className="v2-projects-dir__filters" role="group" aria-label={t('filterLabel')}>
          <button type="button" className="v2-projects-chip" aria-pressed={area === 'all'} onClick={() => setArea('all')}>
            {tp('filterAll')}
          </button>
          {areas.map((a) => (
            <button
              key={a.key}
              type="button"
              className="v2-projects-chip"
              aria-pressed={area === a.key}
              onClick={() => setArea(a.key)}
            >
              {a.label}
              <span className="v2-projects-chip__n">{a.count}</span>
            </button>
          ))}
        </div>
        <p className="v2-projects-dir__count" aria-live="polite">
          {t('count', { count: visibleCount })}
        </p>
      </div>

      <div className="v2-projects-dir__cols" aria-hidden="true">
        <span>{tp('colProject')}</span>
        <span>{tp('colDiscipline')}</span>
        <span>{tp('colYear')}</span>
      </div>

      <ul
        className="v2-projects-dir__list"
        onPointerMove={onMove}
        onPointerLeave={() => setPeek(null)}
        onFocus={onFocus}
        onBlur={() => setPeek(null)}
      >
        {rows.map((row) => (
          <li key={row.slug} data-slug={row.slug} hidden={area !== 'all' && !row.areas.includes(area)}>
            <Link
              href={{ pathname: '/projects/[slug]', params: { slug: row.slug } }}
              className="v2-projects-row"
              aria-label={`${row.title}, ${t('open')}`}
            >
              <ProjectThumb
                title={row.title}
                src={row.preview}
                className="v2-projects-row__thumb"
                sizes="96px"
              />
              <span className="v2-projects-row__title">{row.title}</span>
              <span className="v2-projects-row__kind" lang={row.kindLang}>
                {row.kind}
              </span>
              <span className="v2-projects-row__year">{row.year}</span>
              <span className="v2-projects-row__arrow"><ArrowIcon /></span>
            </Link>
          </li>
        ))}
      </ul>

      <div ref={peekRef} className="v2-projects-peek" data-on={peek ? '' : undefined} aria-hidden="true">
        {peek ? (
          <ProjectThumb key={peek.slug} title={peek.title} src={peek.preview} kind={peek.kind} kindLang={peek.kindLang} sizes="360px" />
        ) : null}
      </div>
    </div>
  );
}
