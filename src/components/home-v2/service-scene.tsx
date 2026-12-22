'use client';

import { useEffect, useRef, useState } from 'react';
import { SERVICE_ART } from '@/components/service-visuals';

/**
 * Hizmetler bölümünün solundaki sahne (hizmet sayfalarındaki çizimin aynısı; SERVICE_ART istemci modülü).
 * Rulodaki komşusu görününce yüklenir: 18 hizmetlik listede hepsi birden inmez, telefonda hiç inmez.
 */
export default function ServiceScene({ slug }: { slug: string }) {
  const [near, setNear] = useState(false);
  const slot = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = slot.current;
    const root = el?.closest('.services__digits');
    if (!el || !root) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        setNear(true);
      },
      { root, rootMargin: '110% 0px' },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  const Art = SERVICE_ART[slug];
  // `span` değil: rulonun kaydırması bütün span'lara uygulanır.
  return <i ref={slot} className="service-slot">{near && Art ? <Art label="" /> : null}</i>;
}
