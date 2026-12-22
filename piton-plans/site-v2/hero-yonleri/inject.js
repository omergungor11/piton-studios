// Hakkımızda hero yön denemesi: canlı sayfaya geçici katman ekler (kod değişmez). Kullanım: evaluate_script içinde window.__heroVariant('a'|'b'|'c').
window.__heroVariant = async (v) => {
  document.querySelectorAll('.__hv').forEach((n) => n.remove());
  const hero = document.querySelector('#about');
  hero.style.position = 'relative';
  hero.style.overflow = 'hidden';
  const pin = hero.querySelector('.about__pin');
  pin.style.position = 'relative';
  pin.style.zIndex = '2';
  const layer = document.createElement('div');
  layer.className = '__hv';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;';
  const imgs = ['grail', 'apekon', 'futurist', 'ambalaj-cini', 'nexos-investment', 'velair-experience', 'radyo-juke', 'velis-ltd', 'beton-store', 'gel-gez-gor', 'sammys-hotel', 'evolve', 'cinetic', 'jefferson', 'horizonte', 'maurice', 'coffi', 'karga', 'naiben', 'daily-food', 'blue', 'favori', 'alp-sigorta', 'halas-exchange', 'pinnacle-yatirim', 'bt-elevator', 'mindloop', 'securify', 'lithos', 'vanguard'];
  if (v === 'a') {
    // A · Ekran duvarı: sağ yarıda eğik, yavaş akan proje sütunları; yazının arkasına doğru ipeğe karışır.
    const cols = [0, 1, 2, 3].map((c) => {
      const list = imgs.filter((_, i) => i % 4 === c);
      const html = [...list, ...list].map((s) => `<img src="/v2/images/river/${s}.webp" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin:0 0 18px;box-shadow:0 20px 40px -20px rgba(0,0,0,.35)">`).join('');
      return `<div style="flex:1;animation:__hvup ${38 + c * 7}s linear infinite ${c % 2 ? 'reverse' : ''}">${html}</div>`;
    }).join('');
    layer.innerHTML = `<style>@keyframes __hvup{from{transform:translateY(0)}to{transform:translateY(-50%)}}</style>
      <div style="position:absolute;top:-30%;right:-6%;width:62%;height:170%;display:flex;gap:18px;transform:rotate(-8deg);
        mask:linear-gradient(90deg,transparent 0%,#000 38%,#000 100%),linear-gradient(180deg,transparent,#000 22%,#000 78%,transparent);mask-composite:intersect;
        -webkit-mask-composite:source-in;filter:grayscale(.85) contrast(1.05);opacity:.55">${cols}</div>`;
  }
  if (v === 'b') {
    // B · 68 iz: her proje bir çizgi, yıl yıl dizili; 2021'den bugüne büyüme arka planın kendisi.
    const years = [[2021, 3], [2022, 4], [2023, 6], [2024, 9], [2025, 13], [2026, 34]];
    const W = 1440, H = 900, x0 = 120, x1 = 1380, base = 820;
    let svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">`;
    const colW = (x1 - x0) / years.length;
    years.forEach(([y, n], yi) => {
      const cx = x0 + yi * colW;
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / 6), col = i % 6;
        const x = cx + 24 + col * 26, h = 120 + ((i * 37) % 70);
        const top = base - row * 18 - h;
        svg += `<line x1="${x}" x2="${x}" y1="${base - row * 18}" y2="${top}" stroke="${y === 2026 && i < 3 ? '#B71727' : '#111'}" stroke-opacity="${y === 2026 && i < 3 ? 0.9 : 0.16}" stroke-width="2" stroke-linecap="round"/>`;
      }
      svg += `<text x="${cx + 24}" y="${base + 40}" font-family="var(--hv2-outfit),Outfit" font-size="15" letter-spacing="1.5" fill="#111" fill-opacity=".38">${y}</text>`;
    });
    svg += `<line x1="${x0}" x2="${x1}" y1="${base + 12}" y2="${base + 12}" stroke="#111" stroke-opacity=".12"/></svg>`;
    layer.innerHTML = svg;
  }
  if (v === 'c') {
    // C · Dev yıl: kenarları kırpılmış, yalnız çizgisi olan "2021"; ipeğin üstünde kabartma gibi durur.
    layer.innerHTML = `<div style="position:absolute;right:-4vw;bottom:-9vw;font-family:var(--hv2-outfit),Outfit;font-weight:300;font-size:46vw;line-height:.8;letter-spacing:-.06em;
      color:transparent;-webkit-text-stroke:1.5px rgba(17,17,17,.16);white-space:nowrap">2021</div>
      <div style="position:absolute;right:3vw;top:38%;font-family:var(--hv2-outfit),Outfit;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:rgba(17,17,17,.45)">Kuruluş · 2021</div>`;
  }
  hero.prepend(layer);
  await new Promise((r) => setTimeout(r, 1200));
  return v;
};
