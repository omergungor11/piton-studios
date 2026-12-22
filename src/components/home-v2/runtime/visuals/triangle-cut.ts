/**
 * visuals/triangleCut — figürü herodaki kürenin dağıldığı üçgenlerle (gl/triangle-grid) dağıtan GLSL. Ağ sabittir; kaydırmayla
 * ilerleyen cephe geçtikçe her üçgen kendi anında merkezine küçülür, titreşir, parlar; imlece yakın kopuklar bütün hâlde itilir.
 * `uFront` = (cephenin tabanı, geçiş yüksekliği, saniye): ilk ikisi uOrigin'den CSS pikseli. `uCursor` triangle-grid'in kendi imleci.
 */
import { TRIANGLE_REVEAL_GLSL } from "@/components/home-v2/runtime/gl/triangle-grid";

export const TRIANGLE_CUT_GLSL = /* glsl */ `
${TRIANGLE_REVEAL_GLSL}
uniform vec3 uFront;
/** Üçgenin ne kadarı duruyor: 0 gitti, 1 bütün. */
float cutWhole(vec2 cell, vec2 cc) {
  float life = (cc.y - uFront.x) / uFront.y - (awkNoise(cell * 0.3) - 0.5) * 0.35;
  return clamp((life - 0.45 * awkHash(cell + 7.3)) / 0.55, 0.0, 1.0);
}
/** x: kalan yüzey (0–1), y: kenar ışığı. */
vec2 triangleCut() {
  vec2 p = (gl_FragCoord.xy - uOrigin) / uDpr;
  if ((p.y - uFront.x) / uFront.y > 1.5) return vec2(1.0, 0.0);
  vec2 cell, cc, under, at;
  float grid;
  bool gap = true;
  vec2 est = cursorField(p, uCursor, 1.0);
  for (int i = 0; i < 8; i++) {
    awkWarp = p - cursorCandidate(p, est, i);
    awkTriangle(cell, cc, grid);
    awkWarp = cursorField(cc, uCursor, 1.0 - cutWhole(cell, cc));
    awkTriangle(under, at, grid);
    if (under == cell) { gap = false; break; }
  }
  if (gap) return vec2(0.0);
  float q = cutWhole(cell, cc);
  if (q >= 1.0) return vec2(1.0, 0.0);
  float line = awkShrunk(awkLeavingSize(cell, q, uFront.z));
  if (line < 0.0) return vec2(0.0);
  return vec2(1.0, (line * 1.5 + (1.0 - q) * 0.2) * awkTwinkle(cell, q, uFront.z) * smoothstep(0.0, 0.35, 1.0 - q));
}`;
