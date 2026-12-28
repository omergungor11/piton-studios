/**
 * GPU'su olmayan ortamlarda (Google'ın PageSpeed ölçüm makineleri, sanal sunucular, sürücüsü düşmüş makineler)
 * tarayıcı WebGL'i yazılımla çizer: bağlam açılır, `getContext("webgl2")` başarılı döner, ama tam ekran sahne ana
 * iş parçacığını saniyelerce kilitler. Ölçülen: hızlandırmalı render'da 320 ms engelleme, yazılım render'da
 * 14.540 ms (aynı makine, 2026-12-24). Google bu yüzden anasayfayı ölçemiyordu (`DEADLINE_EXCEEDED`).
 *
 * Bu yüzden "WebGL var mı" yetmez, "donanımla mı çiziyor" sorulur. Render adı
 * `WEBGL_debug_renderer_info` eklentisinden okunur; `src/components/home-v2/runtime/core/webgl.ts` kullanır.
 */

/** Yazılımla çizen render'ların imzaları (ANGLE, Mesa, Windows ve eski Chrome adlandırmaları). */
const SOFTWARE_RENDERERS = [/swiftshader/i, /llvmpipe/i, /softpipe/i, /software rasterizer/i, /basic render driver/i];

/**
 * Verilen render adı yazılımla mı çiziyor?
 * Ad okunamadığında (eklenti gizlilik ayarıyla kapalı olabilir) donanım varsayılır: sahne kapatılmaz.
 */
export function isSoftwareRenderer(renderer: string | null | undefined): boolean {
  if (!renderer) return false;
  return SOFTWARE_RENDERERS.some((pattern) => pattern.test(renderer));
}
