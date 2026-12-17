'use client';

import { SERVICE_ART } from '@/components/service-visuals';

/** Detay sayfasındaki tek hero sahnesi. `SERVICE_ART` istemci modülü olduğu için sunucudan doğrudan okunamaz. */
export default function ServiceStage({ slug, label }: { slug: string; label: string }) {
  const Art = SERVICE_ART[slug];
  if (!Art) return null;
  return (
    <div className="sv-stage v2-services__stage v2-services__stage--hero">
      <Art label={label} />
    </div>
  );
}
