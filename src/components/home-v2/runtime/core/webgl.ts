/**
 * core/webgl — WebGL kullanan her parçanın sorduğu tek yetenek kontrolü.
 *
 * Nedeni ve ölçümler: `src/lib/webgl-support.ts`. Kısaca: bağlamın açılması yetmez; yazılımla çizen bir render'da
 * (GPU'suz sunucu, Google'ın ölçüm makinesi) sahne ve shader'lar ana iş parçacığını kilitler. Sorana göre iki
 * cevap var, ama bağlam bir kez açılır:
 *   - `hasWebGL2()`        — ana sahne WebGL2 ister (gl/scene.ts).
 *   - `hasAcceleratedWebGL()` — yan parçalar (ön yükleyici, yüzey shader'ı, portre, ürün ekranı) WebGL1 ile de
 *     çalışır; onlar için önemli olan donanımla çizilmesi. Hepsinin WebGL'siz yolu zaten var.
 */
import { isSoftwareRenderer } from "@/lib/webgl-support";

let probed: { webgl2: boolean; accelerated: boolean } | undefined;

function probe(): { webgl2: boolean; accelerated: boolean } {
  if (probed) return probed;
  probed = (() => {
    try {
      const canvas = document.createElement("canvas");
      const gl2 = canvas.getContext("webgl2");
      const gl = gl2 ?? canvas.getContext("webgl");
      if (!gl) return { webgl2: false, accelerated: false };
      const debug = gl.getExtension("WEBGL_debug_renderer_info");
      // Eklenti kapalıysa (gizlilik ayarı) render adı okunamaz; donanım varsayılır, mevcut davranış korunur.
      const renderer = debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) ?? "") : "";
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return { webgl2: !!gl2, accelerated: !isSoftwareRenderer(renderer) };
    } catch {
      return { webgl2: false, accelerated: false };
    }
  })();
  return probed;
}

/** Ana sahnenin istediği WebGL2 var mı? */
export const hasWebGL2 = (): boolean => probe().webgl2;

/** WebGL donanımla mı çiziliyor? Yazılım render'da (SwiftShader, llvmpipe) false. */
export const hasAcceleratedWebGL = (): boolean => probe().accelerated;
