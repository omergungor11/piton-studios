'use client';

import { useEffect, useRef } from 'react';
import type { Heading } from '@/lib/blog';

/**
 * İçindekiler. Başlıklar yazının kendisinden çıkarılır (src/lib/blog.ts), id'ler rehype-slug ile birebir aynı.
 * Masaüstünde yapışkan ve hep açık; dar ekranda açılır. Sunucuda açık render edilir (JS yokken tüm bağlantılar görünür).
 */
export default function BlogToc({ title, headings }: { title: string; headings: Heading[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px)');
    const sync = () => {
      if (ref.current) ref.current.open = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (headings.length < 3) return null;

  return (
    <nav className="v2-blog-toc" aria-label={title}>
      <details ref={ref} open className="v2-blog-toc__details">
        <summary className="v2-blog-toc__title">{title}</summary>
        <ol className="v2-blog-toc__list">
          {headings.map((h) => (
            <li key={h.id} className={h.depth === 3 ? 'v2-blog-toc__sub' : undefined}>
              <a href={`#${h.id}`}>{h.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
