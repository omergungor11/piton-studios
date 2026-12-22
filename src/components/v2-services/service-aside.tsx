'use client';

import { useEffect, useRef, useState } from 'react';
import { SERVICE_ART } from '@/components/service-visuals';

/**
 * Liste sayfasında sayacın altındaki sahne. 18 sahne aynı anda çizilmesin diye yalnız satır etkinken
 * (CounterList ana kabına `data-on` koyar) ve geniş ekranda bağlanır; satır kapanınca solma bitince kaldırılır.
 */
export default function ServiceAside({ slug, label }: { slug: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const Art = SERVICE_ART[slug];

  useEffect(() => {
    const host = ref.current?.closest('.v2-counter__aside-item');
    if (!host) return;
    const wide = window.matchMedia('(min-width: 900px)');
    let timer: number | undefined;
    const sync = () => {
      window.clearTimeout(timer);
      if (host.hasAttribute('data-on') && wide.matches) setMounted(true);
      else timer = window.setTimeout(() => setMounted(false), 600);
    };
    const first = window.requestAnimationFrame(sync);
    const observer = new MutationObserver(sync);
    observer.observe(host, { attributes: true, attributeFilter: ['data-on'] });
    wide.addEventListener('change', sync);
    return () => {
      window.cancelAnimationFrame(first);
      window.clearTimeout(timer);
      observer.disconnect();
      wide.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div ref={ref} className="sv-stage v2-services__stage">
      {mounted && Art ? <Art label={label} /> : null}
    </div>
  );
}
