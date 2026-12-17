'use client';

import { SERVICE_ART } from '@/components/service-visuals';

/** Hizmetler bölümünün solundaki sahne (hizmet sayfalarındaki çizimin aynısı; SERVICE_ART istemci modülü). */
export default function ServiceScene({ slug }: { slug: string }) {
  const Art = SERVICE_ART[slug];
  return Art ? <Art label="" /> : null;
}
