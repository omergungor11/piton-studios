// Dokuzluk blok zemini: sitenin küresi + çevresinde sarmal dönen proje ekranları, tek 3B sahne.
// 3240×12150 (üç blok alt alta) tek tuvale çizilir; satirlar.html bunu her satırın arkasına kaydırarak koyar.
// Ölçü: 1 dünya birimi = 1 px (z=0 düzleminde). Kullanım: const url = await zeminCiz(projeSlugListesi)
import * as THREE from "/vendor/three/three.module.js";

const W = 3240, BH = 4050, H = BH * 3, D = 20000; // D: kamera uzaklığı
const ORB = [{ x: 260, y: 1980, r: 1240, mode: 0 }, { x: -280, y: BH + 2060, r: 1240, mode: 1 }, { x: 240, y: BH * 2 + 2000, r: 1240, mode: 2 }];
const R = 1820, PER = 13, CW = 700, CH = 437, PITCH = 560; // halka yarıçapı, tur başına ekran, ekran ölçüsü, turda iniş

const wy = (sheetY) => H / 2 - sheetY; // tuval y → dünya y

function rnd(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

function orbMesh(o, side) {
  const g = new THREE.IcosahedronGeometry(o.r, 17), n = g.attributes.position.count;
  const bary = new Float32Array(n * 3), fr = new Float32Array(n), r = rnd(7 + o.mode);
  for (let i = 0; i < n; i += 3) { bary.set([1, 0, 0, 0, 1, 0, 0, 0, 1], i * 3); const v = r(); fr[i] = fr[i + 1] = fr[i + 2] = v; }
  g.setAttribute("bary", new THREE.BufferAttribute(bary, 3)); g.setAttribute("fr", new THREE.BufferAttribute(fr, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, side, depthWrite: side === THREE.FrontSide, uniforms: { mode: { value: o.mode }, back: { value: side === THREE.BackSide ? 1 : 0 } },
    vertexShader: `attribute vec3 bary; attribute float fr; varying vec3 vB, vN, vV; varying float vR;
      void main() { vB = bary; vR = fr; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normalize(position)); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float mode, back; varying vec3 vB, vN, vV; varying float vR;
      void main() {
        float e = min(vB.x, min(vB.y, vB.z)), w = fwidth(e), line = 1. - smoothstep(w * .9, w * 2.4, e);
        float mx = max(vB.x, max(vB.y, vB.z)), wd = fwidth(mx), dotv = smoothstep(.915 - wd, .915 + wd, mx);
        vec3 N = normalize(vN); float ndv = abs(dot(N, normalize(vV))), rim = pow(1. - ndv, 2.4);
        float lit = clamp(dot(N, normalize(vec3(-.55, .62, .56))) * .5 + .5, 0., 1.); lit *= lit;
        float sh = .18 + .82 * lit; // gölgede çizgiler söner: cam küre hissi
        if (back > .5) { float a = line * (mode > .5 && mode < 1.5 ? .12 : .04) * (.3 + rim); gl_FragColor = vec4(vec3(.96, .95, .93) * a, a); return; }
        vec3 c = vec3(.024) + rim * rim * .42 + rim * .08 + lit * lit * .075; float a = .95;
        if (mode < .5) { c += line * (.02 + .07 * sh) + dotv * (.03 + .42 * lit * lit + .2 * rim); }
        else if (mode < 1.5) { c += line * (.03 + .3 * lit * sh + .22 * rim); a = .9; }
        else { float f = smoothstep(.7, .72, vR) * (.25 + .75 * smoothstep(.72, 1., vR)); c += f * (.02 + .2 * lit * lit + .08 * rim) * (1. - line) + line * (.02 + .08 * sh + .1 * rim); }
        gl_FragColor = vec4(c * a, a); }`,
    premultipliedAlpha: true,
  });
  const mesh = new THREE.Mesh(g, m); mesh.position.set(o.x, wy(o.y), 0); mesh.rotation.set(0.35, 0.5 + o.mode, 0.12);
  return mesh;
}

// Sarmal: her blokta kürenin çevresinde bir tam tur (yavaş iniş), sonra bir turda alttaki küreye iniş.
function path(phi) { // phi: 0 … 3 blok × 4π
  const turn = Math.PI * 2, k = Math.floor(phi / (2 * turn)), b = Math.max(0, Math.min(2, k)), f = phi - k * 2 * turn;
  const A = ORB[b], Bn = ORB[Math.min(2, b + 1)], below = { x: Bn === A ? A.x : Bn.x, y: Bn === A ? A.y + BH : Bn.y };
  const above = k < 0 ? 1 : 0; // ilk bloğun üstünden gelen parça
  let cx, cy;
  if (k < 0) { const s = f / turn - 1; cx = A.x; cy = A.y - BH + PITCH / 2 + (BH - PITCH) * (0.5 * s + 0.5 * s * s * (3 - 2 * s)); }
  if (f <= turn && k >= 0) { cx = A.x; cy = A.y + PITCH * (f / turn - 0.5); }
  else if (k >= 0) { const s = f / turn - 1, e = 0.5 * s + 0.5 * s * s * (3 - 2 * s); cx = A.x + (below.x - A.x) * (s * s * (3 - 2 * s)); cy = A.y + PITCH / 2 + (below.y - PITCH / 2 - (A.y + PITCH / 2)) * e; }
  const roll = (b % 2 ? 1 : -1) * 0.14, tilt = 0.36, th = phi;
  let x = R * Math.cos(th), y = 0, z = R * Math.sin(th);
  [y, z] = [y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)];
  [x, y] = [x * Math.cos(roll) - y * Math.sin(roll), x * Math.sin(roll) + y * Math.cos(roll)];
  return { p: new THREE.Vector3(cx + x, wy(cy) + y, z), c: new THREE.Vector3(cx, wy(cy), 0), above };
}

async function tex(url) {
  const t = await new THREE.TextureLoader().loadAsync(url); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; return t;
}

export async function zeminCiz(slugs) {
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d");
  // 1) boşluk: siyah zemin, yumuşak ışık şeritleri, toz
  ctx.fillStyle = "#09090a"; ctx.fillRect(0, 0, W, H);
  const r = rnd(41);
  ctx.save(); ctx.filter = "blur(110px)"; ctx.lineCap = "round";
  for (let b = 0; b < 3; b++) for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(244,242,238,${0.06 + r() * 0.07})`; ctx.lineWidth = 160 + r() * 320;
    const cx = W * (0.1 + r() * 0.8), cy = b * BH + BH * r(), rx = 1500 + r() * 1900, ry = 2200 + r() * 2400, a0 = r() * 6.28;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, -0.5 + r(), a0, a0 + 0.9 + r() * 0.9); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * H, s = 1.2 + r() * r() * 5; ctx.fillStyle = `rgba(244,242,238,${0.12 + r() * 0.5})`; ctx.beginPath(); ctx.arc(x, y, s, 0, 6.3); ctx.fill(); }

  for (const o of ORB) { // kürenin arkasında yumuşak ışık: boşluktan ayrışsın
    const gx = W / 2 + o.x - o.r * 0.35, gy = o.y - o.r * 0.4, g = ctx.createRadialGradient(gx, gy, o.r * 0.3, gx, gy, o.r * 1.9);
    g.addColorStop(0, "rgba(244,242,238,.13)"); g.addColorStop(1, "rgba(244,242,238,0)"); ctx.fillStyle = g; ctx.fillRect(0, o.y - o.r * 2.4, W, o.r * 4.8);
  }
  // 2) 3B sahne
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(1); gl.setSize(W, BH, false); gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setClearColor(0, 0);
  const cam = new THREE.PerspectiveCamera((2 * Math.atan(H / 2 / D) * 180) / Math.PI, W / H, 2000, 60000); cam.position.set(0, 0, D);
  const scene = new THREE.Scene();
  for (const o of ORB) { const bk = orbMesh(o, THREE.BackSide); bk.renderOrder = 1; const fr = orbMesh(o, THREE.FrontSide); fr.renderOrder = 2; scene.add(bk, fr); }

  const maps = await Promise.all(slugs.map((s) => tex(`/assets/ekran/${s}.webp`)));
  const geo = new THREE.PlaneGeometry(CW, CH), step = (Math.PI * 2) / PER, total = 3 * 4 * Math.PI;
  let n = 0;
  for (let phi = -Math.PI * 2 + step / 2; phi < total; phi += step) {
    const a = path(phi), b = path(phi + 0.01); if (a.p.y > 1e5) continue;
    const t = maps[(n++ * 7) % maps.length], ai = t.image.width / t.image.height, pa = CW / CH;
    const T = b.p.clone().sub(a.p); T.y *= 0.3; T.normalize(); const Nn = a.p.clone().sub(a.c); Nn.y *= 0.15; Nn.normalize(); if (Nn.z < 0) { Nn.negate(); }
    if (T.x < 0) T.negate(); // yazı her zaman soldan sağa okunsun
    const Y = new THREE.Vector3().crossVectors(Nn, T).normalize(), Z = new THREE.Vector3().crossVectors(T, Y).normalize();
    const depth = (a.p.z / R + 1) / 2; // 0 arka … 1 ön
    const m = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, side: THREE.DoubleSide,
      uniforms: { map: { value: t }, br: { value: 0.22 + 0.38 * depth * depth }, sat: { value: 0.55 + 0.5 * depth }, crop: { value: new THREE.Vector2(Math.min(1, pa / ai), Math.min(1, ai / pa)) }, size: { value: new THREE.Vector2(CW, CH) } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform sampler2D map; uniform float br, sat; uniform vec2 crop, size; varying vec2 vUv;
        void main() { vec2 p = (vUv - .5) * size, q = abs(p) - size * .5 + 30.; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - 30., aa = fwidth(d);
          float a = 1. - smoothstep(-aa, aa, d); if (a < .003) discard;
          vec3 c = texture2D(map, vec2(.5 + (vUv.x - .5) * crop.x, 1. - (1. - vUv.y) * crop.y)).rgb;
          c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, sat) * br; c += (1. - smoothstep(-5., -2., -d - 0.) ) * 0.; c = mix(c, vec3(.75), smoothstep(-4.5, -1.5, d) * .28 * br);
          gl_FragColor = vec4(c * a, a); }` });
    const mesh = new THREE.Mesh(geo, m); mesh.matrixAutoUpdate = false;
    mesh.matrix.makeBasis(T, Y, Z).scale(new THREE.Vector3(1, 1, 1)).setPosition(a.p); mesh.renderOrder = a.p.z < 0 ? 0 : 3;
    scene.add(mesh);
  }
  for (let b = 0; b < 3; b++) { cam.setViewOffset(W, H, 0, b * BH, W, BH); cam.updateProjectionMatrix(); gl.render(scene, cam); ctx.drawImage(gl.domElement, 0, b * BH); }
  gl.dispose(); gl.forceContextLoss();
  const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.93));
  return URL.createObjectURL(blob);
}
