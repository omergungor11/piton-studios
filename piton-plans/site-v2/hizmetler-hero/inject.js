// Hizmetler hero yön denemesi: canlı sayfaya geçici katman ekler (kod değişmez).
// Kullanım: evaluate_script içinde await window.__svcHero('a'|'b'|'c'|'off', hostSelector).
window.__svcHero = async (v, hostSel) => {
  document.querySelectorAll('.__sh').forEach((n) => n.remove());
  if (v === 'off') return 'off';
  const host = document.querySelector(hostSel);
  host.style.position = 'relative';
  host.style.overflow = 'hidden';
  [...host.children].forEach((c) => { if (!c.classList.contains('__sh')) { c.style.position = c.style.position || 'relative'; c.style.zIndex = '2'; } });
  const layer = document.createElement('div');
  layer.className = '__sh';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;';

  if (v === 'a') {
    // A · Sahne mozaiği: 18 hizmet sahnesi sağ üstte eğik ızgarada, yavaşça akar; metne doğru ipeğe karışır.
    const svgs = window.__svcScenes || [];
    const cell = (s) => `<div style="aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#141414;box-shadow:0 24px 50px -24px rgba(0,0,0,.45)">${s.replace('<svg', '<svg style="width:100%;height:100%;display:block"')}</div>`;
    const cols = [0, 1, 2].map((c) => {
      const list = svgs.filter((_, i) => i % 3 === c);
      return `<div style="flex:1;display:flex;flex-direction:column;gap:18px;animation:__shup ${46 + c * 8}s linear infinite ${c % 2 ? 'reverse' : ''}">${[...list, ...list].map(cell).join('')}</div>`;
    }).join('');
    layer.innerHTML = `<style>@keyframes __shup{to{transform:translateY(calc(-50% - 9px))}}</style>
      <div style="position:absolute;top:-35%;right:-4%;width:54%;height:180%;display:flex;gap:18px;rotate:-8deg;opacity:.5;filter:grayscale(.35);
        -webkit-mask:radial-gradient(ellipse 75% 60% at 85% 25%,#000 0%,rgba(0,0,0,.55) 45%,transparent 80%);mask:radial-gradient(ellipse 75% 60% at 85% 25%,#000 0%,rgba(0,0,0,.55) 45%,transparent 80%)">${cols}</div>`;
  }

  if (v === 'b') {
    // B · Teknoloji şeritleri: hizmetlerde kullandığımız 74 araç, eğik ve büyük, zıt yönlere kayan şeritler.
    const tools = ['Claude', 'OpenAI', 'Gemini', 'LangChain', 'Python', 'TypeScript', 'PostgreSQL', 'pgvector', 'Vercel', 'Next.js', 'React', 'Prisma', 'Node.js', 'Redis', 'Docker', 'Zod', 'Figma', 'Framer', 'Tailwind', 'JavaScript', 'Contentful', 'Sanity', 'Stripe', 'Clerk', 'Flask', 'Google Cloud', 'React Native', 'Expo', 'Service Workers', 'Workbox', 'Sentry', 'PayTR', 'DHL API', 'Resend', 'n8n', 'Zapier', 'Make', 'Twilio', 'WhatsApp Cloud API', 'Google Cloud AI', 'Azure AI', 'Notion', 'Miro', 'BigQuery', 'SQL', 'dbt', 'Airbyte', 'Airflow', 'Prefect', 'Looker', 'Metabase', 'Terraform', 'GitHub Actions', 'Kubernetes', 'Datadog', 'Grafana', 'Google Ads', 'GA4', 'Google Tag Manager', 'Looker Studio', 'Search Console', 'SEMrush', 'Meta Ads Manager', 'Meta Pixel', 'Conversions API', 'Meta Business Suite', 'Screaming Frog', 'Ahrefs', 'PageSpeed Insights', 'Schema.org', 'Surfer', 'Claude Code', 'VS Code', 'Cursor'];
    const rows = [0, 1, 2, 3, 4, 5].map((r) => {
      const list = tools.filter((_, i) => i % 6 === r);
      const words = list.map((t, i) => `<span style="${(i + r) % 5 === 0 ? 'color:rgba(183,23,39,.28)' : ''}">${t}</span>`).join('<span style="opacity:.35"> · </span>');
      return `<div style="white-space:nowrap;display:flex;width:max-content;animation:__shx ${70 + r * 9}s linear infinite ${r % 2 ? 'reverse' : ''}"><span style="padding-right:.6em">${words}<span style="opacity:.35"> · </span></span><span style="padding-right:.6em">${words}<span style="opacity:.35"> · </span></span></div>`;
    }).join('');
    layer.innerHTML = `<style>@keyframes __shx{to{transform:translateX(-50%)}}</style>
      <div style="position:absolute;top:-6%;left:-10%;right:-10%;rotate:-6deg;font-family:var(--hv2-outfit),Outfit;font-weight:300;font-size:clamp(2.2rem,5.4vw,5.6rem);line-height:1.16;letter-spacing:-.03em;color:rgba(17,17,17,.075);
        -webkit-mask:radial-gradient(ellipse 60% 75% at 80% 30%,#000 0%,rgba(0,0,0,.6) 45%,transparent 75%);mask:radial-gradient(ellipse 60% 75% at 80% 30%,#000 0%,rgba(0,0,0,.6) 45%,transparent 75%)">${rows}</div>`;
  }

  if (v === 'c') {
    // C · Şemanın başlangıcı: aşağıdaki şemanın kırmızı çizgisi hero'da başlar; 18 durak, her biri bir hizmet numarası.
    const W = 1440, H = 900;
    let svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;font-family:var(--hv2-outfit),Outfit">
      <defs><linearGradient id="__shl" x1="0" x2="1"><stop offset="0" stop-color="#111" stop-opacity=".1"/><stop offset=".55" stop-color="#111" stop-opacity=".35"/><stop offset="1" stop-color="#B71727"/></linearGradient></defs>
      <path d="M 560 940 C 760 860 860 700 1000 620 S 1260 470 1480 330" fill="none" stroke="url(#__shl)" stroke-width="1.6" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;animation:__shd 2.4s cubic-bezier(.22,1,.36,1) .2s forwards"/>`;
    layer.innerHTML = `<style>@keyframes __shd{to{stroke-dashoffset:0}}@keyframes __shf{from{opacity:0}}</style>${svg}</svg>`;
    const path = layer.querySelector('path');
    host.prepend(layer);
    const len = path.getTotalLength();
    let marks = '';
    for (let i = 0; i < 18; i++) {
      const p = path.getPointAtLength(len * (0.06 + (i / 17) * 0.88));
      const last = i === 17;
      const up = i % 2 === 0;
      marks += `<g style="animation:__shf .5s ease-out ${0.4 + i * 0.1}s both">
        <line x1="${p.x}" x2="${p.x}" y1="${p.y}" y2="${p.y + (up ? -34 : 34)}" stroke="#111" stroke-opacity=".14"/>
        <circle cx="${p.x}" cy="${p.y}" r="${last ? 5 : 3.2}" fill="${last ? '#B71727' : '#f6f4f0'}" stroke="${last ? '#B71727' : '#111'}" stroke-opacity="${last ? 1 : .4}" stroke-width="1.2"/>
        <text x="${p.x}" y="${p.y + (up ? -42 : 50)}" text-anchor="middle" font-size="11" letter-spacing="1" fill="#111" fill-opacity=".4">${String(i + 1).padStart(2, '0')}</text></g>`;
    }
    layer.querySelector('svg').insertAdjacentHTML('beforeend', marks);
    await new Promise((r) => setTimeout(r, 2800));
    return v;
  }

  host.prepend(layer);
  await new Promise((r) => setTimeout(r, 1500));
  return v;
};
