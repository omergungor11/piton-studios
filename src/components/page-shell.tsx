'use client';

import V2Shell from '@/components/v2/v2-shell';

interface PageShellProps {
  children: React.ReactNode;
  /** Tam ekran deneyimlerde alt çerçeve çubuğunu gizler. */
  immersive?: boolean;
  /**
   * Dönüştürülmüş (site-v2) sayfa gövdesi: tam genişlik `.v2-main`. Verilmezse gövde eski `.page-main`
   * kutusunda ve eski tipografiyle kalır (dönüşümü bekleyen sayfalar). Bkz. piton-plans/site-v2/kit.md.
   */
  bare?: boolean;
}

/**
 * Tüm iç sayfaların kabuğu. 2026-12-17'den beri site-v2 kabuğunu (components/v2) render eder: üst başlık,
 * tam ekran menü, footer, alt çerçeve çubuğu. Eski özel imleç, aurora arka planı, cam şekiller ve sabit
 * aksiyon düğmeleri iç sayfalarda yok.
 */
export default function PageShell({ children, immersive = false, bare = false }: PageShellProps) {
  return (
    <V2Shell immersive={immersive} bare={bare}>
      {children}
    </V2Shell>
  );
}
