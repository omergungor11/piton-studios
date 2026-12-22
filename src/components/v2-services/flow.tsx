import type { CSSProperties } from 'react';
import type { ServiceFlowDef } from '@/components/service-visuals/flows';

/**
 * "Nasıl çalışır" akışı: soldan sağa aşamalar (dar ekranda yukarıdan aşağı). Gerçek bir sıra olduğu için numaralı liste;
 * merkezdeki düğüm tek vurgu rengiyle. Sunucu bileşeni, hareket yok.
 */
export default function ServiceFlowV2({ def, nodes }: { def: ServiceFlowDef; nodes: Record<string, string> }) {
  return (
    <ol className="v2-services__flow" style={{ '--stages': def.stages.length } as CSSProperties}>
      {def.stages.map((stage, i) => (
        <li key={i} className="v2-services__flow-stage">
          <span className="v2-services__flow-idx v2-label" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <ul>
            {stage.map((id) => (
              <li key={id} className={id === def.core ? 'is-core' : undefined}>
                {nodes[id] ?? id}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
