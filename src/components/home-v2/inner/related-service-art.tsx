'use client';

import { useEffect, useRef, useState } from 'react';
import { SERVICE_ART } from '@/components/service-visuals';

/**
 * "Bunlara da ihtiyacınız olabilir" satırındaki hizmet sahnesi. Anasayfadaki `ServiceScene` rulonun içine bağlı
 * (kök `.services__digits`); bu satırlar sayfanın kendisinde durduğu için yükleme görünüm alanına göre yapılır.
 */
export default function RelatedServiceArt({ slug }: { slug: string }) {
  const [near, setNear] = useState(false);
  const slot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        setNear(true);
      },
      { rootMargin: '50% 0px' },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  const Art = SERVICE_ART[slug];
  return (
    <span ref={slot} className="inner-service-related__art" aria-hidden="true">
      {near && Art ? <Art label="" /> : null}
    </span>
  );
}
