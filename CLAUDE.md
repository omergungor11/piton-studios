# Piton

Piton dijital ajansının portfolyo sitesi: proje ekran görüntüleri ve vaka çalışmaları üzerine kurulu, 3 dilli (tr/en/ru).
Repo `github.com/omergungor11/piton-studios`, deploy Vercel (`main` = production, pitonstudios.com).

Site tamamen statik: veritabanı, auth ve panel yok; Neon ve Vercel Blob değerlendirilip vazgeçildi, geri önerme.
Tek dinamik parça iletişim formu (`/api/contact` → Resend).

## Komutlar

```bash
pnpm dev              # localhost:3000
pnpm typecheck
pnpm lint
pnpm content:check    # her içerik değişikliğinden sonra; eksik çeviride exit 1
pnpm build
```

## site-v2 (canlı sürüm, 2026-12-21)

- Bütün canlı sayfalar `src/components/home-v2/` motorunu kullanır: anasayfa `home-v2.tsx` + `sections.tsx`, iç sayfalar
  `inner/*.tsx` (ortak iskelet `inner/shell.tsx`), header/footer `chrome.tsx`, WebGL ve kaydırma `runtime/`.
- Eski site kodu hâlâ repoda ama canlıda render edilmez: `components/chrome.tsx`, `page-shell.tsx`, `site-footer.tsx`,
  `scenes/`, `projects-v2/`, `home-client.tsx` ve rotalardaki `page-client.tsx` dosyaları. `components/v2*` da reddedilmiş
  ara tasarımdır, ama bazı parçaları kullanılıyor olabilir; silmeden önce import'una bak. Yeni iş için örnek alma.
- Yeni motorlu rota `home-v2/not-on-v2.tsx`'teki `STATIC` ya da `UNDER` listesine eklenir; eklenmezse eski genel
  katmanlar da render edilir.
- Runtime DOM'u sınıf ve `data-*` ile bulur, kaydırmayı kendisi yönetir. Motorlu sayfada Lenis yok; site içi linkler düz
  `<a href>`. `id`, `data-reveal`, `data-surface-*` kullanımını mevcut sayfalardan aynen al.
- Metinler: anasayfa `messages/*.json` → `homeV2`; iç sayfalar `src/messages/v2/<paket>/<dil>.json` → `v2<Paket>`.
- Üst menü iki yerde ayrı yazılı: anasayfa `chrome.tsx`, iç sayfalar `inner/shell.tsx`; link eklerken ikisini de değiştir.
  Projeler'in alt öğesi (Konseptler) yalnız `chrome.tsx`'te, ikisi için ortak.
  Telefon menüsünün satır yüksekliği `home-v2-site.css`'te 9 satıra göre hesaplanır, satır sayısı değişirse güncelle.
- Telefonda (`isTouchLayout()`) kaydırmaya bağlı transform, pin, `data-bend` ve `dvh` yükseklik kullanma; `position: sticky`,
  `svh` ve DOM zemini kullan. iOS'ta gerisi titrer. Neden ve ölçüm: `piton-plans/site-v2/mobil-performans.md`.
- `home-v2.css`'te "Verbatim: do not edit" bölümleri var; düzeltmeler `home-v2-site.css`'e yazılır.
- `/v2`, `/v2-kit`, `/projects-v2`, `/font-lab` yalnız geliştirme içindir.
- Tasarım kararları ve iç sayfa kuralları: `piton-plans/site-v2/plan.md` ve `agent-brief-motor.md`. Tasarım işinden önce oku.
- Müzik ve tık sesi lisans nedeniyle kapalı. Önceki canlı sürüm `canli-v1-son` etiketinde.

## Bilgi nerede (işe başlamadan ilgili olanı oku)

Auto-memory index'i her session'da kendiliğinden gelir, aşağıdakiler gelmez:
- Bir özelliğin neden böyle yapıldığı, performans, font ve Saiber listesi: `piton-docs/MEMORY.md`.
- Şehir, çözüm, SSS, hizmet görselleri, e-posta ya da fiyat bölümünde büyük değişiklik: `piton-docs/claude-md-arsiv-2026-12-22.md`
  içindeki ilgili başlık. Oradaki menü, footer, 3B bulut, Lenis ve `SplitWords` anlatımı eski siteye aittir.
- Özellik planları `piton-plans/`, geçmiş `piton-docs/CHANGELOG.md`.

## İçerik kuralları

- **Uydurma yok:** rakam, müşteri, yorum, ofis yazılmaz. Vaka çalışmaları repolardan doğrulanır ve rakamsızdır. Projesi
  olmayan şehirde uzaktan hizmet dürüstçe söylenir; başka şehirdeki iş "referans" diye çerçevelenmez.
- **Görünür metinde** dosya yolu ya da fonksiyon adı gibi kod ifadesi olmaz.
- **Marka adı Piton** (`SITE.name`). "Piton Studios" yalnız domain, e-posta, sosyal URL'ler, repo adı ve
  `what-is-piton-studios` anchor'ında kalır. `SITE.formerName` JSON-LD'de eski adı eşleştirir, silme.
  Ekler: Piton'da / Piton'dan / Piton'dur; İngilizce Piton's.
- **Konsept projeler:** `client: "Piton"`, referans adı metinde açık; gerçek marka müşteri olarak yazılmaz.
- **Saiber ortaklı projeler:** `collaborator: "Saiber"` (liste: `piton-docs/MEMORY.md`).
- Kulüp/nightlife projeleri ve Aydın Transfer kullanıcı kararıyla kaldırıldı, geri ekleme.

## Veri ve URL'ler

- İçerik `src/lib/data.ts` (WORKS, SERVICES), `sectors.ts`, `solutions.ts`, `locations.ts`, `faq.ts` + `messages/*.json`.
- **`slug` kanonik kimliktir.** Kodda linkler hep kimlikle kurulur; dil başına URL `src/lib/slugs.ts`'te, dönüşüm yalnız
  `@/i18n/navigation` ve sayfaların `resolveSlug` çağrısında. `usePathname` yerel yolu değil iç şablonu döndürür.
- Yayındaki slug değişirse eski slug için `next.config.ts`'e yönlendirme ekle. Kaldırılan hizmet `REMOVED_SERVICES`'e,
  çözüm `REMOVED_SOLUTIONS`'a yazılır.
- **SSS soru id'leri kalıcı anchor'dır** (`#faq-{id}`), değiştirme.
- **Yeni hizmet:** `data.ts` (sıra önemli) + 3 dilde `servicesList` ve `serviceVisuals` + `service-icons.tsx` + `slugs.ts` +
  `service-visuals/` içinde sahne, `flows.ts` girdisi ve `index.tsx` haritası.
- **Yeni SSS:** `faq.ts` + 3 dilde `faqItems.<id>`.
- **Yeni şehir / çözüm:** `locations.ts` / `solutions.ts` + 3 dilde `locationItems` / `solutionItems`.
- **Yeni konsept:** `concepts.ts` + 3 dilde `v2/innerConcepts` → `items.<slug>`. `live: true` yapmadan önce sitenin bağlandığı
  sunucuları ölç; yeni bir dış sunucu varsa gizlilik metnine ekle ya da `live: false` bırak (yeni sekmede açılır).
- **Vaka çalışması:** `works.<slug>.caseStudy` {challenge, solution, highlights[], stack[], outcome}, 3 dilde.
- Görseller repoda, `public/assets/` altında; harici depolama yok.
- **Sektör** sayfası o sektörün hub'ıdır; **çözüm** sayfası (hizmet × sektör) sektör metnini tekrar etmez.

## Blog (`content/blog/{tr,en,ru}/*.mdx`)

- `translationKey` zorunlu, içindekiler otomatik. `faq` frontmatter'ı SSS bölümü ve FAQPage JSON-LD üretir.
- İç linkler dil önekli ve yerel adresle yazılır (`/tr/blog/...`); öneksiz link yanlış dile düşer.
- MDX bileşenleri: `BarChart`, `TrendChart`, `StatGrid`, `Callout`, `KeyTakeaways`, `BlogFigure` (`alt` ve `caption` zorunlu).
- Sayfalama adresleri yalnız `src/lib/blog-links.ts`'ten üretilir.
- `MDXRemote`'ta `blockJS: false` zorunlu, yoksa component prop'ları `undefined` gelir.
- Yazı sahnesi eklerken `blog-visuals/index.tsx` ve `art-keys.ts` birlikte güncellenir.
- OG görselinde `₺` glifi yok: frontmatter `description`'da "TL" yaz.
- Yazılardaki sayılar senaryo modeli ya da gösterge bandı olarak işaretlenir.

## Fiyatlar

- TR metinler TL, en/ru euro; kur 1 € = 45 ₺. Bantlar `messages/*.json` → `pricingPage`.
- Bant değişirse `PRICING_UPDATED` (`src/lib/pricing.ts`) ve şu 5 yazı × 3 dil birlikte güncellenir: maliyet,
  ai-otomasyon-roi, nextjs-vs-wordpress, çok-dilli-site, e-ticaret-cro. Mobil uygulama ve aylık büyüme bantları blogda geçmez.
- Fiyat sayfasındaki kapsam seçici bandı seçimlere göre daraltır; soru listesi ve ağırlıklar `src/lib/pricing.ts`'te.
  `?is=<paket>` ile o iş seçili açılır (hizmet sayfalarındaki "Fiyatınızı hesaplayın").
- Bantlar kesin fiyat değildir; bilinçli olarak `Offer` / `AggregateOffer` şeması yok.

## SEO ve GEO

- `buildPageMetadata` başlık, açıklama ve varsayılan OG görselini yazar. Rotanın kendi `opengraph-image.tsx`'i varsa
  `ownOgImage: true` zorunlu, yoksa config görseli onu ezer.
- Diğer dilde karşılığı olmayan sayfa (blog etiketi) `selfOnlyAlternates: true` alır.
- SSS cevabının ilk paragrafı soruyu 40–60 kelimede doğrudan yanıtlar. Cevaplar native `<details>` içinde kapalıyken de
  DOM'da durur: koşullu render yok, arama eşleşmeyene `hidden` verir.

## Hukuk, form ve e-posta

- Hukuki metinler `content/legal/{tr,en,ru}/*.mdx`; Türkçe esastır. Veri sorumlusu, adres ve tarih yalnız `src/lib/legal.ts`'te.
- Site kontrolü (`src/lib/site-check/`) ziyaretçinin yazdığı adresi sunucudan açar: bu istekler yalnız `fetchPublic` ile yapılır
  (iç ağ koruması), yazılan adres loglanmaz. Değişiklikten sonra `pnpm test:site-check`.
- Sitede tek çerez `NEXT_LOCALE`. Yeni çerez, piksel, harici script, üçüncü taraf servis ya da e-posta sağlayıcısı
  değişikliğinde çerez + gizlilik metni (3 dil) ve `LEGAL.updated` birlikte güncellenir; zorunlu olmayan çerez onay
  banner'ı gerektirir.
- `LEGAL_READY` (ad + adres dolu) değilse hukuki sayfalar 404 olur, form notu ve sitemap girdileri gizlenir.
- Gelen kutusu `hi@pitonstudios.com` Zoho Mail'de (AB), gönderim Resend'de; `CONTACT_FROM_EMAIL` doğrulanmış
  `pitonstudios.com` adresinden olmalı.
- Form hatası sessizce yutulmaz: `RESEND_API_KEY` yoksa açık hata ve e-posta adresi gösterilir. Hız sınırı doğrulamadan
  sonra sayılır. Vercel env: `RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL`, `CONTACT_FROM_EMAIL`, `PAGESPEED_API_KEY`.
- E-posta şablonları `src/lib/email/`, önizleme `/api/email-preview` (dev). Düz metin sürümünü ve kampanyadaki ret linkini
  kaldırma: 6563 sayılı Kanun ve İYS gereği zorunlu.
- `conversion-tracker.tsx` `wa.me`, `tel:`, `mailto:` linklerini kendisi yakalar; olaylara kişisel veri yazılmaz.

## Görsel sahneler (`service-visuals/`, `blog-visuals/`)

Sahnede kelime ve rakam yok, yalnız `kit` renkleri. Hareket `sv-flow` / `sv-pulse` / `sv-float` ile; `sv-float`,
`transform` niteliği olan `<g>`'ye konmaz (CSS ezer). `SERVICE_ART` ve `BLOG_ART` istemci modülüdür: sunucuda "sahnesi var mı"
sorusu blogda `hasBlogArt()`, fiyatta `pricing-art.tsx` ile çözülür.

## Çalışma düzeni

- Commit: `feat(TASK-XXX): açıklama`. Görev listesi `piton-tasks/task-index.md`; Phase 0–1'deki `NEVER_DONE` işler planlanmıyor.
- Paralel içerik agent'ı yalnız kendi çıktı dosyasına yazar, git komutu çalıştırmaz, paket kurmaz. (Bir agent başkalarının
  işini "izinsiz" sanıp stash'ledi.) CSS bayat görünürse `.next` silinip dev server yeniden başlatılır.
- Dış servise bağlı özellikte süre sınırı lokal tahminle değil, yayından önce en ağır gerçek örnekle ölçülerek konur. Önizleme
  Vercel girişi ister: gerçek anahtarlı denemeyi Ömer'den iste.
- Kod standartları `piton-config/conventions.md`, agent skill ayarları `docs/agents/`.
