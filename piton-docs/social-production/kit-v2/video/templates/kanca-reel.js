// Kanca reeli (~10 sn): tam kadraj. Büyütülmüş, döndürülmüş ekran görüntüsü üstünde kinetik başlık:
// soru → cevap (adımlar tek tek) → aksiyon. Görsel üstündeki metin için sabit koyu perde (data-scrim).
import { fx, words, wordsFx, track, prog, E } from "../scene.js";

const KEYS = [
  { t: 0, x: -420, y: 0, s: 1.0, r: -5 },
  { t: 3.3, x: -250, y: 20, s: 1.08, r: -4 },
  { t: 4.1, x: 250, y: -30, s: 1.35, r: -2 },
  { t: 6.4, x: 330, y: -50, s: 1.42, r: -2.5 },
  { t: 7.2, x: 0, y: 0, s: 1.12, r: -5 },
  { t: 10, x: 60, y: 10, s: 1.2, r: -4.5 },
];

export default {
  duration: 10,
  formats: ["story", "feed45"],
  checkTimes: [1.2, 5.9, 9.9],
  stills: [1.2, 3.0, 5.4, 9.0],

  build: (s, k) => `
    <div class="kc-bg"><img class="kc-img" src="${s.image}" alt=""></div>
    <div class="kc-dim"></div>
    <div class="kc-glow"></div>
    <header class="k-top" data-over-media data-scrim="#3a3a3a">
      <span data-role="micro">${k.esc(k.brand)}</span>
      <span data-role="micro">${k.esc(k.site)}</span>
    </header>
    <div class="kc-text" data-over-media data-scrim="#3a3a3a">
      <h1 data-role="display" class="kc-q">${words(s.question, k)}</h1>
      <div class="kc-a">
        <p data-role="title" class="kc-at">${k.esc(s.answerTitle)}</p>
        <ol class="kc-steps">${(s.steps || [])
          .map((w, i) => `<li><span data-role="micro">${String(i + 1).padStart(2, "0")}</span><span data-role="display">${k.esc(w)}</span></li>`)
          .join("")}</ol>
      </div>
      <div class="kc-c">
        <h1 data-role="display">${words(s.action, k)}</h1>
        <p data-role="lead" class="s-btn">${k.esc(s.site || k.site)}</p>
      </div>
    </div>`,

  init: (root) => ({
    img: root.querySelector(".kc-img"),
    q: root.querySelector(".kc-q"),
    at: root.querySelector(".kc-at"),
    steps: [...root.querySelectorAll(".kc-steps li")],
    c: root.querySelector(".kc-c h1"),
    btn: root.querySelector(".kc-c .s-btn"),
    top: root.querySelector(".k-top"),
  }),

  at(t, st) {
    const k = track(t, KEYS);
    st.img.style.transform = `translate(calc(-50% + ${k.x}px), ${k.y}px) scale(${k.s}) rotate(${k.r}deg)`;
    fx(st.top, t, { i: [0, 0.4], dy: 0 });
    wordsFx(st.q, t, { i: [0.05, 0.08, 0.55], o: [3.2, 0.05, 0.4] });
    fx(st.at, t, { i: [3.7, 0.5], o: [6.2, 0.4], dy: 40 });
    st.steps.forEach((li, n) => {
      const pi = prog(t, 4.1 + n * 0.45, 0.55, E.out5);
      const po = prog(t, 6.2 + n * 0.05, 0.4, E.io);
      li.style.opacity = pi * (1 - po);
      li.style.visibility = pi * (1 - po) < 0.003 ? "hidden" : "visible";
      li.style.transform = `translateX(${-90 * (1 - pi)}px) translateY(${-40 * po}px)`;
    });
    wordsFx(st.c, t, { i: [6.7, 0.1, 0.55] });
    fx(st.btn, t, { i: [7.7, 0.6], dy: 40 });
  },
};
