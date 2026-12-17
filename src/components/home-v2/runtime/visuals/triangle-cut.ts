/**
 * visuals/triangleCut — modelin alt ucunu sitenin üçgen ağıyla dağıtan GLSL: aşağı indikçe üçgenler küçülür, kopanların
 * kenarı parlar. `uCut` = (sol, taban, üçgen kenarı, geçiş yüksekliği), piksel.
 */
export const TRIANGLE_CUT_GLSL = /* glsl */ `
uniform vec4 uCut;
/** x: kalan yüzey (0–1), y: kenar çizgisi. */
vec2 triangleCut() {
  vec2 p = gl_FragCoord.xy - uCut.xy;
  float h = uCut.z * 0.866;
  float row = floor(p.y / h), fy = fract(p.y / h);
  float x = p.x / uCut.z + mod(row, 2.0) * 0.5, fx = fract(x);
  bool up = fx > fy * 0.5 && fx < 1.0 - fy * 0.5;
  float k = floor(x) + step(0.5, fx), dx = x - k;
  float m = 3.0 * (up ? min(fy, min(1.0 - fx - fy * 0.5, fx - fy * 0.5)) : min(1.0 - fy, min(fy * 0.5 - dx, fy * 0.5 + dx)));
  vec2 id = vec2((up ? floor(x) : k + 0.5) - mod(row, 2.0) * 0.5, row);
  float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
  float level = (row + (up ? 0.333 : 0.667)) * h / uCut.w;
  float size = clamp((level - rnd * 0.62) / 0.38, 0.0, 1.0);
  if (size >= 1.0) return vec2(1.0, 0.0);
  float soft = 3.0 / h * 1.2;
  float edge = m - (1.0 - size);
  float keep = smoothstep(0.0, soft, edge) * step(0.04, size);
  return vec2(keep, keep * (1.0 - smoothstep(soft, soft * 2.2, edge)) * (1.0 - size * 0.7));
}`;
