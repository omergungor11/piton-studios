# Piton - Task Index

## Dashboard

| Phase | Name | Total | Done | In Progress | Pending | Blocked |
|-------|------|-------|------|-------------|---------|---------|
| 0 | Project Setup | 7 | 7 | 0 | 0 | 0 |
| 1 | Core Infrastructure | 6 | 6 | 0 | 0 | 0 |
| 2 | Frontend / UI | 6 | 6 | 0 | 0 | 0 |
| 3 | Enhancements | 2 | 2 | 0 | 0 | 0 |
| 4 | SEO + Blog + Iletisim | 8 | 8 | 0 | 0 | 0 |
| 5 | Icerik Uretimi | 22 | 22 | 0 | 0 | 0 |
| 6 | Interaktif Portfolyo R&D | 2 | 2 | 0 | 0 | 0 |
| 7 | Blog Rehberleri | 2 | 2 | 0 | 0 | 0 |
| 8 | Portfolyo Guncellemeleri | 1 | 1 | 0 | 0 | 0 |
| 9 | Hukuki Uyum | 1 | 1 | 0 | 0 | 0 |
| 10 | Site Geneli UI | 1 | 1 | 0 | 0 | 0 |
| 11 | Büyüme Sayfaları | 6 | 6 | 0 | 0 | 0 |
| 12 | Hizmet & URL Yeniden Yapılanması | 5 | 5 | 0 | 0 | 0 |
| 13 | SEO, Dönüşüm & Görsel Deneyim (TASK-071..078) | 8 | 7 | 0 | 0 | 0 |
| 14 | Fiyatlandırma (TASK-079) | 1 | 1 | 0 | 0 | 0 |
| 15 | Liste Görselleri & Blog Sayfalama (TASK-080..082) | 3 | 3 | 0 | 0 | 0 |
| 16 | Marka Adı & Tipografi (TASK-083..084, 086..088) | 5 | 5 | 0 | 0 | 0 |
| 17 | Mobil Alt Kontroller (TASK-085) | 1 | 1 | 0 | 0 | 0 |
| 18 | Anasayfa Vurguları & Proje Etkileşimi (TASK-089..093, 096..102, 107..112, 116, 119) | 20 | 20 | 0 | 0 | 0 |
| 19 | Proje Sırası & Görünürlük (TASK-094..095, 103, 117..118, 120..122) | 8 | 8 | 0 | 0 | 0 |
| 20 | Performans (TASK-104..106, 113..115, 123, 129) | 8 | 8 | 0 | 0 | 0 |
| 21 | site-v2 sonrası: Fiyatlar, Menü/Footer, SEO/GEO (TASK-130..136) | 7 | 7 | 0 | 0 | 0 |
| **Total** | | **130** | **129** | **0** | **0** | **0** |

**Progress**: 131/132 (TASK-075 teklif sihirbazı kullanıcı kararıyla REVERTED)

> ⚠️ **Phase 0-1'de yanlis COMPLETED isaretli tasklar var.** 2026-07-29'da kod tabani
> tarandiginda su tasklarin hicbir zaman uygulanmadigi tespit edildi. Duzeltilmis
> durumlari asagida `NEVER_DONE` olarak isaretli — gecmis kayit olarak birakildi,
> yeniden yapilmasi PLANLANMIYOR (site tamamen statik calisiyor).

---

## Phase 0: Project Setup

| ID | Task | Agent | Complexity | Status | Dependencies |
|----|------|-------|-----------|--------|-------------|
| TASK-001 | Next.js + pnpm init | devops | S | COMPLETED | - |
| TASK-002 | Meta directories (piton-tasks, piton-docs, piton-config, piton-plans) | docs | S | COMPLETED | - |
| TASK-003 | .claude/ hooks, commands, settings | devops | M | COMPLETED | TASK-001 |
| TASK-004 | CLAUDE.md master configuration | docs | M | COMPLETED | TASK-002 |
| TASK-005 | Supabase setup + env config | devops | M | **NEVER_DONE** | — `@supabase/supabase-js` hic kurulmadi |
| TASK-006 | Lint, format, TypeScript config | devops | S | COMPLETED | TASK-001 |
| TASK-007 | Git repo init + first commit | devops | S | COMPLETED | TASK-001..006 |

## Phase 1: Core Infrastructure

| ID | Task | Agent | Complexity | Status | Dependencies |
|----|------|-------|-----------|--------|-------------|
| TASK-008 | Supabase Storage bucket + video upload | backend | M | **NEVER_DONE** | — bucket yok; videolar 2026-07-28'de silindi |
| TASK-009 | Supabase DB schema (projects, videos, categories) | database | M | **NEVER_DONE** | — SQL yazildi, hic calistirilmadi; dizin silindi |
| TASK-010 | Video optimization pipeline (compression, thumbnails) | backend | L | **NEVER_DONE** | — src'de tek .mp4 referansi yok |
| TASK-011 | API routes (projects CRUD, video serve) | backend | M | **NEVER_DONE** | — boyle bir route hic olmadi |
| TASK-018 | Supabase client setup (@supabase/ssr) | backend | S | **NEVER_DONE** | — paket kurulu degil |
| TASK-019 | Admin CRUD API routes (all tables) | backend | M | **CANCELLED** | — panel kurulmayacak (2026-07-29 karari) |
| TASK-020 | Framer Motion scroll animations | frontend | M | COMPLETED | TASK-016 |
| TASK-021 | Three.js / 3D elements | frontend | L | COMPLETED | TASK-016 |

## Phase 2: Frontend / UI

| ID | Task | Agent | Complexity | Status | Dependencies |
|----|------|-------|-----------|--------|-------------|
| TASK-012 | Design system + global styles (tasarimdan) | frontend | M | COMPLETED | TASK-007 |
| TASK-013 | Video player component (lazy load, autoplay) | frontend | L | **NEVER_DONE** | — site screenshot tabanli |
| TASK-014 | Portfolio grid + video lightbox | frontend | L | COMPLETED (grid) | video lightbox yok |
| TASK-015 | Landing page + navigation | frontend | M | COMPLETED | TASK-012 |
| TASK-016 | Responsive + performance optimization | frontend | M | COMPLETED | TASK-014,015 |
| TASK-017 | Vercel deployment + domain setup | devops | S | COMPLETED | TASK-016 |


## Phase 4: SEO + Blog + Iletisim (2026-07-28 / 29)

| ID | Task | Complexity | Status | Commit |
|----|------|-----------|--------|--------|
| TASK-022 | SEO altyapisi: sitemap (267 URL), robots, hreflang, canonical | L | COMPLETED | `25b4087` |
| TASK-023 | JSON-LD: Organization, WebSite, BreadcrumbList, CreativeWork, Service, FAQPage | M | COMPLETED | `25b4087` |
| TASK-024 | Dinamik OG gorselleri (proje / hizmet / blog) | M | COMPLETED | `25b4087` |
| TASK-025 | Cok dilli metadata duzeltmesi — en/ru sayfalari Turkce indexleniyordu | M | COMPLETED | `25b4087` |
| TASK-026 | MDX blog: liste, yazi, etiket sayfalari, RSS, 3 dilde 2'ser yazi | L | COMPLETED | `25b4087` |
| TASK-027 | Vercel Analytics + Speed Insights | S | COMPLETED | `25b4087` |
| TASK-028 | Eksik hero gorselleri — 35 proje sayfasi production'da kirikti | M | COMPLETED | `df5a926` |
| TASK-029 | Calisan iletisim formu (Resend, honeypot, rate limit) | L | COMPLETED | `3ff8b74` |

## Phase 5: Icerik Uretimi (2026-08-08)

| ID | Task | Complexity | Status | Commit |
|----|------|-----------|--------|--------|
| TASK-030 | Blog MDX component seti (BarChart, TrendChart, StatGrid, Callout, KeyTakeaways), otomatik icindekiler tablosu, frontmatter `faq` → FAQPage JSON-LD, rehype-slug | L | COMPLETED | `7f550e0` |
| TASK-031 | 3 uzun form SEO/GEO uyumlu blog yazisi × 3 dil (9 MDX) — tablo, grafik, SSS ve 54 dogrulanmis ic link | L | COMPLETED | `7f550e0` |
| TASK-032 | 3 blog yazisi daha × 3 dil (9 MDX): Next.js vs WordPress, cok dilli site/hreflang, e-ticaret CRO | L | COMPLETED | `da26da1` |
| TASK-033 | Anasayfa nav'ina Blog linki (chrome.tsx masaustu + mobil) — yalnizca ic sayfalarda vardi | S | COMPLETED | `da26da1` |
| TASK-034 | Blog fiyatlandirmasi: TR yazilari TL'ye, en/ru euro bantlari gercek fiyat seviyesine cekildi (5 yazi × 3 dil) | M | COMPLETED | `a8cff3a` |
| TASK-035 | Projeler sayfasina interaktif Etki Paneli (5 boyut, imlecle taranan SVG grafik, 3 dil) + showreel baslik hatasi | M | COMPLETED | `d309309` |
| TASK-036 | Projeler sayfasindaki "Studyo Tanitim" showreel bolumu kaldirildi (JSX + CSS + 3 dil ceviri) | S | COMPLETED | `ade9d00` |
| TASK-037 | Yeni marka logosu (python + devre karti dunya): arka plan alfaya cevrildi, logo.webp + icon/apple-icon/favicon yeniden uretildi | S | COMPLETED | `0b8daea` |
| TASK-038 | Etki Paneli hizmetler sayfasina tasindi; icerik 5 web boyutundan 6 boyuta genisletildi (otomasyon, AI, performans, SEO/GEO, donusum, bakim) | M | COMPLETED | `c8da455` |
| TASK-039 | Projeler sayfasina Teslim Akisi: 6 adimli interaktif surec seridi, her adimda cikti/gereksinim + farkli disiplinlerden ornek proje | M | COMPLETED | `c8da455` |
| TASK-040 | Baslik sarma duzeltmesi: projeler hero'su ve Teslim Akisi basligi kapsayici genislik kapagi yuzunden 2 satira dusuyordu | S | COMPLETED | `4df5169` |
| TASK-041 | Hakkinda sayfasi elden gecirildi: 3 interaktif bolum (rakamlar, zaman cizelgesi, yetenek haritasi), gomulu Turkce metinler i18n'e tasindi, sayilar WORKS'ten turetiliyor | L | COMPLETED | `4df5169` |
| TASK-042 | Surunen yilan animasyonu: preloader'da ilerlemeye bagli yilan + sayfa arka planinda kaydirmayla suzulen 3 yilan (CSS sprite, 164 KB) | M | COMPLETED | `22bcd16` |
| TASK-043 | Yilan scrollbar: tarayici cubugunun yerine gecen, suruklenebilir sag kenar rayi (90 derece cevrilmis sprite) | M | COMPLETED | `5617aa1` |
| TASK-044 | Bolum kenarini sarmalayan yilan: CSS Motion Path + onde/arkada iki katman, 3 bolumde deneme | M | COMPLETED | `0d66cb1` |
| TASK-045 | Yilan sarmalama elden gecirildi: kose kirilmasi duzeltildi (36 dilim + adim hizalamasi), tek katmana indi, arka plan yilanlari kaldirildi | M | COMPLETED | `33a85d4` |
| TASK-046 | Ic sayfalar anasayfanin arka planini kullaniyor; aurora blur(80px) kaldirilarak kaydirma 2 kat hizlandi | M | COMPLETED | `33a85d4` |
| TASK-047 | Icerik duzeltmeleri: yil filtresi -> alan filtresi, is karmasi alan kartlari, yanlis "web'den AI'a gectik" anlatimi, proje yillari dagitildi | L | COMPLETED | `33a85d4` |
| TASK-048 | Onizlemesi olmayan projeler icin arayuz iskeleti yer tutucu + 2 yeni ekran goruntusu | S | COMPLETED | `33a85d4` |
| TASK-049 | Tipografi sistemi: Space Grotesk (baslik/govde/nav) + IBM Plex Mono (numara, kategori, sayac, tarih, teknik metadata); JetBrains Mono ve Press Start 2P kaldirildi, `latin-ext` eklendi | L | COMPLETED | `4a245e5` |
| TASK-050 | Hizmet sayfalarindaki abartili rakamlar portfoye dayandirildi (15 hizmet x 4 rakam x 3 dil; site ici celiski 750+ vs 40+); 3 hizmet kaldirildi (ai-training, ai-chatbot, prompt-engineering) + 301 yonlendirme | L | COMPLETED | `d93858d`, `34789bf` |
| TASK-051 | SSS sayfasi: 12 kategori x 75 soru x 3 dil (225 soru-cevap), FAQPage + WebPage(speakable) JSON-LD, `/llms.txt`, 14 AI crawler izni, cevap-once GEO yazimi, native `<details>` (kapaliyken de DOM'da) | L | COMPLETED | — |
| TASK-052 | Donusum bolumleri: referanslar sahnesi (vaka sonuc kartlari — taslak yorum/karusel yerine dogrulanabilir 6 sonuc karti), 6 adimlik surec sahnesi (teknoloji adi gecmez), fiyatlandirma sayfasi (TL/euro, 3 dil), hero rakamlar seridi (49+/10+/12/3), 11 sektorel landing + indeks (3 dil; egitim + guzellik referanssiz, tum sayfalarda "Sektore bakisimiz" detail bolumu), nav + routing + sitemap entegrasyonu | L | COMPLETED | — |

## Phase 6: Interaktif Portfolyo R&D (2026-09-04)

| ID | Task | Complexity | Status | Commit |
|----|------|-----------|--------|--------|
| TASK-053 | Projects V2 yerel prototipi: 15 gercek proje mockup'i, scroll-driven 3B spiral/helis, hover/touch proje odagi, WebGL2 destekli mobil 3B profil, kosullu HTML fallback, production 404 korumasi | L | COMPLETED (LOCAL ONLY) | — |
| TASK-054 | Proje bulutunu anasayfa "Öne Çıkan Projeler" sahnesine entegre et: ortak `ProjectCloudSection`, `src/lib/project-cloud.ts`, `projectCloud` cevirileri (3 dil), `.scene--cloud`, alt chrome offset'i, sahne takip duzeltmesi | M | COMPLETED | — |

> `/projeler-v2` rotasi dev-only prototip olarak kaldi; canli deneyim anasayfa sahnesinde.
> Mobil kabul profilleri: 390x844 ve 430x932 portre ile kisa-yatay telefon. Ilk
> dokunus odaklar, ikinci dokunus detay sayfasini acar; reduced-motion, Save-Data,
> WebGL2 veya context failure durumlarinda HTML fallback kullanilir.

---

### Iptal edilenler (2026-07-29 kullanici karari)

| ID | Task | Durum | Not |
|----|------|-------|-----|
| — | Neon Postgres + Drizzle + icerik gocu | **CANCELLED** | Kod `af59eae`, geri alindi `df5a926` |
| — | Auth.js + admin panel | **CANCELLED** | Kod `dcaeea2`, geri alindi `75ce1bc` |
| — | Vercel Blob medya altyapisi | **CANCELLED** | Hic baglanmadi, `c03fd1c` |
| — | i18n refaktoru (JSON bolme) | **CANCELLED** | `pnpm content:check` ile yonetiliyor |

## Phase 7: Blog geliştirme (2026-09-05)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-055 | Üç detaylı Türkçe rehber; kaynakça, grafik veri tabloları, BlogPosting geliştirmeleri ve bağlantı doğrulaması | L | COMPLETED |
| TASK-057 | Yapay zekânın web tasarım ve kodlamaya etkisi rehberi (tr): doğrulanmış birincil kaynaklı veriler, 2 grafik, sayı kartları, yeni `FlowDiagram` MDX bileşeni, SSS, kaynakça, iç linkler | L | COMPLETED |

## Phase 8: Portfolyo güncellemeleri (2026-09-14)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-058 | Hukuki sayfalar (tr/en/ru): Gizlilik + KVKK Aydınlatma, Çerez Politikası, Kullanım Koşulları; `src/lib/legal.ts` + `LEGAL_READY` kapısı, footer/form/sitemap entegrasyonu | M | COMPLETED |
| TASK-056 | VELAIR portfolyoya eklendi: canlı siteden desktop (1440×810) + mobil (860×1856) önizleme, tr/en/ru çeviriler, SSS proje sayısı 49 → 50; projeler listesinde EKH Yapı'nın yerine #09'a alındı (EKH Yapı → #50) | S | COMPLETED |

## Phase 10: Site geneli UI (2026-09-15)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-066 | 7 yeni hizmet (özel yazılım, mobil, e-ticaret, ERP & CRM, WhatsApp & chatbot, Meta reklamları, bakım & destek), Agentic AI kaldırma + yönlendirme, Eğitim & Danışmanlık adı | L | COMPLETED |
| TASK-067 | 13 sektör hub'ı (Mühendislik + Sanayi yeni), tüm ilgili hizmetler × 3 dil | L | COMPLETED |
| TASK-068 | Çözümler: SEO ağırlıklı 3 çözüm kaldırıldı, yeni hizmetlere dayalı benzersiz çözümler × 3 dil | L | COMPLETED |
| TASK-069 | Yerel URL mimarisi: slugs.ts, navigation sarmalayıcıları, ru segmentleri, otomatik yönlendirmeler, iç link dönüşümü | L | COMPLETED |
| TASK-070 | Menü: Hizmetler paneli + öne çıkan çözümler, mobil akordeon ve sıra; iletişim başlığı çevirisi | M | COMPLETED |
| TASK-071 | SEO denetimi (515 URL tarama + Lighthouse) ve düzeltmeler: ru etiket 404, etiket hreflang, varsayılan OG görseli, liste sayfası JSON-LD, başlık/açıklama uzunlukları, yetim sayfalar, anasayfa erişilebilirlik, llms.txt | L | COMPLETED |
| TASK-072 | E-posta tasarım sistemi (`src/lib/email`): iletişim bildirimi + 3 dilde otomatik yanıt canlıda, kampanya şablonu, dev önizleme rotası | M | COMPLETED |
| TASK-073 | Ambalaj Cini referans kartı tutarlılığı + tekrar eden 4 proje özetinin farklılaştırılması (3 dil) | S | COMPLETED |
| TASK-074 | Dönüşüm takibi: iletişim link tıklamaları + form gönderimi Vercel Analytics olayları, gizlilik metni güncellemesi | S | COMPLETED |
| TASK-075 | Teklif sihirbazı (fiyatlar sayfası) + iletişim formuna `?brief=` ön doldurma | M | **REVERTED** — 2026-09-19 kullanıcı kararıyla kaldırıldı (gereksiz) |
| TASK-076 | Yeni hizmetler için 3 blog yazısı × 3 dil (ERP mi Excel mi, WhatsApp Business API, web sitesi bakımı) | L | COMPLETED |
| TASK-077 | Hizmet sayfası görselleri: 18 kodla üretilmiş SVG hero sahnesi + "Nasıl çalışır" akış diyagramı × 3 dil (3 paralel ajan) | L | COMPLETED |
| TASK-078 | Lenis yumuşak kaydırma + başlık/açıklama/kart reveal animasyonları, paralaks (3 paralel ajan) | L | COMPLETED |
| TASK-060 | 4 blog yazısının en/ru çevirisi (erişilebilir formlar, B2B landing, site yenileme SEO, yapay zekânın etkisi) | M | COMPLETED |
| TASK-061 | Dile özel 404 (`[locale]/not-found.tsx` + catch-all), 3 dil | S | COMPLETED |
| TASK-062 | 10 şehir sayfası (`/bolgeler`, `/web-tasarim/[slug]`), ortak `landing-view` | L | COMPLETED |
| TASK-063 | 12 hizmet × sektör çözüm sayfası (`/cozumler`, `/cozumler/[slug]`) | L | COMPLETED |
| TASK-064 | 5 karşılaştırma yazısı × 3 dil (ajans/freelancer, site kurucu, Shopify, PWA, Google Ads/SEO) | L | COMPLETED |
| TASK-065 | 6 rakamsız teknik vaka çalışması (`works.{slug}.caseStudy`) × 3 dil + Supabase izlerinin kaldırılması | M | COMPLETED |
| TASK-079 | Fiyatlar sayfası: mobil uygulama paketi (piyasa analiziyle 180.000–500.000 ₺) + aylık büyüme hizmetleri bölümü (SEO & GEO 7.000 ₺/ay, Google Ads ve Meta 10.000 ₺/ay, reklam bütçesi hariç) × 3 dil | M | COMPLETED |
| TASK-059 | Ortak `SiteFooter` (anasayfa + iç sayfalar): iki satır — menü / teknoloji ikonları · "Piton Studios © 2026" · hukuki linkler; iletişim sosyal ikonlarına Upwork, Behance, Dribbble, Fiverr | S | COMPLETED |

## Phase 15: Liste görselleri ve blog sayfalama (2026-09-20)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-080 | Liste görselleri: projeler tablosuna 16:9 ekran görüntüsü kolonu (görseli olmayan 15 projede baş harf yer tutucusu) + hizmetler listesi kartlarına 18 SVG sahnesi (tembel render, animasyon yalnızca hover) | M | COMPLETED |
| TASK-081 | Blog sayfalama: sayfa başına 10 yazı, yol tabanlı ve 3 dilde çevrili segment (`sayfa`/`page`/`stranitsa`), etiket sayfaları, canonical + rel=prev/next + sitemap | M | COMPLETED |
| TASK-082 | Blog yazı görselleri: 20 hero SVG sahnesi (translationKey başına) + 9 gövde şeması (`BlogFigure`), yazı detayı ve blog listesi kartlarında | L | COMPLETED |

## Phase 16: Marka adı & tipografi (2026-10-02 / 08)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-083 | Marka adı "Piton Studios" → "Piton": site metinleri, 3 dil çeviri, blog + hukuki MDX, e-posta şablonları, OG, JSON-LD (`alternateName` eski ad); domain ve e-posta aynı | M | COMPLETED |
| TASK-084 | Marka tipografisi: 24 fontlu yerel karşılaştırma, arama/filtreler; seçilen Nippo'nun hero, nav ve mobil menüdeki Piton yazılarına uygulanması | S | COMPLETED |
| TASK-086 | Qurova DEMO'yu kayıtlı aday olarak sakla; Gotico Antiqua'yı font karşılaştırmasına ekle (26 seçenek, yeni font varsayılan önizleme) | S | COMPLETED |
| TASK-087 | Hero, nav, mobil menü ve font önizlemelerindeki marka yazısını küçük harfle “piton” yap | S | COMPLETED |
| TASK-088 | Hero rozetlerini Nippo Medium 500 fontuna geçir (anasayfa ve font önizlemesi) | S | COMPLETED |

## Phase 17: Mobil alt kontroller (2026-10-08)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-085 | Mobilde sol sahne göstergesi ile sağ WhatsApp/telefon butonlarını aynı yüksekliğe ve alt hizaya getir | S | COMPLETED |

## Phase 18: Anasayfa vurguları & proje etkileşimi (2026-10-08)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-089 | Konuşalım ve Piton? vurgularını Nippo yap; proje animasyonunu görsel alanında kaydırmaya bağla, dışından sayfaya devam et | M | COMPLETED |
| TASK-090 | Anasayfa bölüm etiketlerini ve Hakkında başlığındaki ürünler vurgusunu Nippo yap | S | COMPLETED |
| TASK-091 | Nasıl Çalışıyoruz başlığındaki altı adımda vurgusunu Nippo yap | S | COMPLETED |
| TASK-092 | Öne çıkan projeler başlığındaki projelerden kelimesini Nippo ve firma rengiyle vurgula | S | COMPLETED |
| TASK-093 | Anasayfadaki Hakkında bölümünü kaldır; sahne sayısını ve iletişim etiketini güncelle | S | COMPLETED |
| TASK-096 | İkinci bölümdeki Tamamlanan Proje ve Yıllık Deneyim etiketlerini Nippo yap | S | COMPLETED |
| TASK-097 | Mobil süreç kutularını Detaylar bağlantısıyla ayrı Nasıl Çalışıyoruz sayfasına taşı | M | COMPLETED |
| TASK-098 | Mobil anasayfa süreç bölümündeki süre notunu ve Projeni anlat butonunu kaldır | S | COMPLETED |
| TASK-099 | Neden Piton özellik kartlarını mobilde iki sütunda göster | S | COMPLETED |
| TASK-100 | Hero üstündeki Tasarım · Kod · AI — Dijital Stüdyo satırını kaldır | S | COMPLETED |
| TASK-101 | Proje slider'ında dört projeden sonra sayfaya devam et; proje alanında gezinmeyi koru | M | COMPLETED |
| TASK-102 | Mobil iletişim bölümünde Fiverr bağlantısını gizle | S | COMPLETED |
| TASK-107 | Hero istatistik barındaki sayıları Nippo fontuna geçir | S | COMPLETED |
| TASK-108 | Konuşalım bölümündeki 50+, 5+ ve 24h değerlerini Nippo fontuna geçir | S | COMPLETED |
| TASK-109 | Anasayfa hizmet kartlarını tablet ve mobilde iki sütunda göster | S | COMPLETED |
| TASK-110 | Mobil hizmet kartlarında sıra numarası ve kategori badge'ini yan yana tut | S | COMPLETED |
| TASK-111 | Nasıl Çalışıyoruz bölümünü anasayfadan kaldır; ayrı sayfada tek sütunda göster | S | COMPLETED |
| TASK-112 | Öne çıkan projeler scroll önizlemesinin mesafesini yarıya indir | S | COMPLETED |

## Phase 19: Proje sırası & görünürlük (2026-10-08)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-094 | Projeler listesinde Kabizzu #01 ve Velis LTD #10 olacak şekilde yerlerini değiştir | S | COMPLETED |
| TASK-095 | Belirtilen 22 projeyi yalnızca Seçilmiş Projeler tablosundan gizle; filtre sayılarını ve liste JSON-LD verisini eşleştir | S | COMPLETED |
| TASK-103 | Naiben'i portfolyo ve anasayfa öne çıkanlarının ilk sırasına ekle; Radyo Juke'u anasayfa seçkisinden kaldır | S | COMPLETED |

## Phase 20: Performans (2026-10-09)

| ID | Task | Complexity | Status |
|----|------|------------|--------|
| TASK-104 | Mobil Lighthouse darboğazlarını ölç; ilk ekran, 3B yükleme ve fontları optimize et; üretim ölçümü ve etkileşimleri doğrula | L | COMPLETED |
| TASK-105 | Canlı siteyi mobil / masaüstü ve temel sayfa türlerinde ölç; tekrarlı sonuçları, kaynak yükünü ve geliştirme önceliklerini raporla | M | COMPLETED |
| TASK-106 | Ajanlarla kalan CSS, ön indirme ve ilk ekran yüklerini azalt; aynı üretim profilinde önce/sonra ve kullanıcı akışlarını doğrula | L | COMPLETED |
| TASK-113 | Kritik yükteki veri/çeviri, font ve dekorasyon trafiğini azalt; anasayfa/hizmetler/projeler LCP'sini tekrarlı üretim ölçümleriyle doğrula | L | COMPLETED |
| TASK-114 | Başlangıç animasyon motorunu küçült; native Reveal davranışını ve tekrarlı performansı doğrula, commit ve push yap | M | COMPLETED |
| TASK-115 | Paralel agentlarla mobil ilk ekran animasyonlarını, ortak CSS ve font/görsel yükünü azalt; üretim karşılaştırması ve akışları doğrula, push yap | L | COMPLETED |
| TASK-116 | Projeler sayfası teslim akışında mobil adım geçişi (otomatik ortalama + önceki/sonraki) | S | COMPLETED |
| TASK-117 | Projeler sayfası ekran görüntüsü şeridinden 10 projeyi kaldır | S | COMPLETED |
| TASK-118 | Mindloop ve sonrasını 13. sıraya taşı, Arslan Coin Center ve Aydın Transfer'i şeritten kaldır | S | COMPLETED |
| TASK-119 | Proje adları ve iç sayfa kırmızı başlık vurgularını Nippo'ya geçir | S | COMPLETED |
| TASK-120 | Proje tablosundan 6 projeyi kaldır | S | COMPLETED |
| TASK-121 | Anasayfa öne çıkan projeleri projeler sayfası şeridiyle eşle | S | COMPLETED |
| TASK-122 | Hizmet sırası: AI Entegrasyonu, ERP & CRM, Özel Yazılım başa (menü, sayfa, numaralar) | S | COMPLETED |
| TASK-123 | Görsel yükleme hızı: proje bulutu optimize texture, kademeli yükleme, `/assets` cache | S | COMPLETED |
| TASK-124 | Evolve, Coffi, Karga, Neuneu konsept projelerini portfolyonun başına ekle (önizleme, canlı link, 3 dil, 3B bulut) | S | COMPLETED |
| TASK-125 | Salih Defterali, Cyprokey, Gabfest 2025, Orchid Tent ve mükerrer Aydın Transfer hikâyesini kaldır; önceki/sonraki gezintisini tablodaki projelerle sınırla | S | COMPLETED |
| TASK-126 | Daily Food, Maurice, Cinetic, Blue, Jefferson, Favori, 31 for 31, Horizonte konsept projelerini portfolyonun başına ekle (Vercel deploy, önizleme, canlı link, 3 dil) | S | COMPLETED |
| TASK-127 | Grail, Apekon ve Futurist konsept projelerini portfolyonun başına ekle (önizleme, canlı link, 3 dil) | S | COMPLETED |
| TASK-128 | FurCRM vaka çalışması (repodan doğrulanmış, rakamsız, 3 dil) | S | COMPLETED |
| TASK-129 | Mobil performans: site-v2 motorunda telefon kalite kademesi, zorunlu layout temizliği, tuval/görsel yükü (plan ve ölçüm: `piton-plans/site-v2/mobil-performans.md`) | L | COMPLETED |
| TASK-130 | Footer'a WhatsApp ve telefon butonları; alt çerçevedeki WhatsApp düğmesi ve logo işareti büyütüldü (3 dil) | S | COMPLETED |
| TASK-131 | SEO: Search Console 404 adresleri için yanlış dil slug kuralı (slugs.ts) ve açık eşleme; "/" → /tr kalıcı, middleware Link başlığındaki hatalı hreflang kapatıldı | S | COMPLETED |
| TASK-132 | SEO: İnşaat ERP çözüm sayfası "inşaat ERP programı" aramasına göre başlık, meta, H1 ve giriş (3 dil); menü ve iç link metni; ilgili yazı ERP mi Excel mi | S | COMPLETED |
| TASK-133 | Fiyatlar sayfası yenilendi: kapsam seçici, karşılaştırma tablosu, açılır kapsam listeleri; bütçe cetvelinde top ve çizgi hizası; menü, footer ve hizmet sayfalarından link (3 dil) | M | COMPLETED |
| TASK-134 | SEO: Proje sayfalarından ilgili bölge (web tasarım şehir) sayfasına iç link (3 dil); KKTC meta başlığına "Kıbrıs" | S | COMPLETED |
| TASK-135 | GEO: kimlik bilgisi tutarlılığı (SSS proje sayıları portfolyodan hesaplanır), konum/KKTC cevabı ve yeni KKTC SSS'i (3 dil), Organization JSON-LD (adres, hizmet bölgesi, kuruluş yılı), llms.txt bölgeler ve İngilizce özet | S | COMPLETED |
| TASK-136 | SSS sayfası menüye ve footer'a eklendi (3 dil); telefon menüsü kısa ekrana sığıyor, son satır kesilmiyor | S | COMPLETED |
| TASK-137 | GEO: çalışma biçimi tutarlılığı — SSS, 10 bölge sayfası, Hakkımızda, Organization JSON-LD ve llms.txt "tamamen uzaktan" yerine Türkiye ve KKTC'de gerektiğinde yüz yüze görüşme (3 dil) | S | COMPLETED |
| TASK-138 | Konseptler sayfası: 16 site sayfanın içindeki pencerede canlı çalışır, 3'ü yeni sekmede açılır; Projeler'den ve footer'dan ulaşılır, gizlilik ve çerez metni güncellendi (3 dil) | M | COMPLETED |
| TASK-139 | Ücretsiz site kontrolü: kendi hızlı kontrolümüz + PageSpeed puanları, menü linki, gizlilik metni (3 dil); canlıda | L | COMPLETED |
| TASK-140 | Sektörler sayfası bağlantı şeması olarak yeniden kuruldu, menüye ve footer'a eklendi; 6 yeni sektör (13 → 19) ve iki proje (Marisland, Tradeium), 3 dil (commit'lerde TASK-137) | L | COMPLETED |
| TASK-141 | GEO: konum her yerde Eskişehir — SSS, bölge sayfaları, Organization JSON-LD ve llms.txt (3 dil); ofis iddiası yok | S | COMPLETED |
| TASK-142 | Hukuki sayfalarda veri sorumlusu konumu yalnız il (Eskişehir); yazılı başvuru için posta adresi e-postayla iletilir (3 dil) | S | COMPLETED |
| TASK-143 | Gel Gez Gör önizleme görsellerinden (masaüstü, mobil, telefon, galeri, gri, küre) Google Translate çubuğu temizlendi | XS | COMPLETED |
| TASK-144 | GEO: sektör, çözüm ve bölge sayfalarındaki SSS soruları FAQPage JSON-LD olarak da yazılır; KKTC ve Lefkoşa sayfalarına KKTC SSS sorusu ve proje süresi eklendi | S | COMPLETED |
| TASK-145 | SEO: Proje sayfalarından ilgili sektör sayfasına iç link (3 dil); sektör sayfalarının site içi linki 1-2 idi | S | COMPLETED |
| TASK-146 | Ambalaj Cini "%30 büyüme" oranı her yerden kaldırıldı (3 dil site metni, 6 blog yazısı, e-posta örneği, veri); yerine repodaki kapsam ve teknoloji bilgisi yazıldı | S | COMPLETED |
| TASK-147 | SEO: Projeler sayfasına "Daha eski projeler" bilgi kutusu (iletişime); anasayfa süreç bölümünden Nasıl çalışıyoruz sayfasına link (3 dil) | XS | COMPLETED |
| TASK-148 | 3B sahne ve shader'lar yalnız donanım hızlandırmalı WebGL'de açılır (GPU'suz ortamda Google ölçemiyordu); sahnesiz yoldaki konsol hataları giderildi (ölçüm: `piton-plans/site-v2/webgl-yazilim-render.md`) | M | COMPLETED |
| TASK-149 | GEO: Clutch profili Organization JSON-LD `sameAs` listesine eklendi; llms.txt'teki profil linkleri site adıyla yazılır | XS | COMPLETED |
| TASK-150 | SEO: Lefkoşa/Nicosia bölge sayfası meta başlık ve açıklaması tıklama için yenilendi (3 dil); "web design nicosia" 4,9. sırada, 0 tık | XS | COMPLETED |
| TASK-151 | Açılış ekranı daha erken açılır: sayaç 3B motor inerken sayar, three.js ve yansıma haritası küçüldü, `/v2` dosyaları tarayıcıda saklanır (ölçüm: `piton-plans/site-v2/acilis-suresi.md`) | M | COMPLETED |
| TASK-152 | Projeler sayfası Google puanı: ilk galeri görselleri HTML'de, kareler baştan yerinde (kayma yok), React #418 baştan çizme hatası bütün sayfalarda giderildi (`piton-plans/site-v2/projeler-puani.md`) | M | COMPLETED |
| TASK-153 | SEO: Anasayfa Google başlığı ve açıklaması hizmetleri ve bölgeyi söylüyor (3 dil); eski başlık "Piton — Dijital Stüdyo" hiçbir hizmet kelimesi taşımıyordu | XS | COMPLETED |
| TASK-154 | GEO: llms.txt'e vaka çalışmaları (projeler tablosunda görünenler) ve İngilizce bölüm (hizmet, bölge, vaka, SSS adresleri) eklendi | XS | COMPLETED |
| TASK-155 | SEO: anasayfa ve Google açıklaması hizmet bölgesiyle (Kıbrıs ve Türkiye; Lefkoşa, Girne, İstanbul, uzaktan her yer), merkez iddiası yok: "Lefkoşa merkezli" yanlıştı, "Eskişehir merkezli" oradaki PİTON Technology ile karışıyordu; site ikonu sabit adreste, logo yeni dosya adıyla | S | COMPLETED |
| TASK-157 | GEO: Organization JSON-LD'ye kurucu (founder, Person) ve llms.txt özetine kurucu ve Saiber ortaklığı; bilgi anasayfadaki Muhatabınız bölümüyle aynı | XS | COMPLETED |
| TASK-156 | SEO: Otel sitesi çözüm sayfası Google başlığı "online rezervasyon" aramasına göre (3 dil); transfer proje sayısı ru/tr metinlerinde 5 → 4 düzeltildi | XS | COMPLETED |
| TASK-160 | SEO: anasayfa denetiminin ilk paketi: Google'ın siyah ekran görüntüsü (çok yüksek pencere), görünen başlık h1, hizmet bölgesi satırı ve bölge linkleri, proje kartlarından vaka sayfalarına link, hizmet adını söyleyen linkler, 42/69 proje açıklaması, sitemap tarihi, telefon JSON-LD | S | IN_REVIEW |
| TASK-159 | SEO: QR menü çözüm sayfası Google başlığı "электронное меню" / dijital menü aramasına göre (3 dil); TASK-153 durumu COMPLETED | XS | IN_REVIEW |
| TASK-158 | GEO: llms.txt'e Rusça bölüm (hizmet, bölge, vaka, SSS adresleri); EN ve RU bölümü tek fonksiyondan üretilir | XS | COMPLETED |
| TASK-160 | GEO: Proje sayfası CreativeWork JSON-LD: dil, vaka sonucu (abstract), Saiber ortaklığı (contributor); konseptlerde müşteri yazılmaz, "Concept project" türü | XS | COMPLETED |
| TASK-161 | SEO: 19 sektör sayfasının Google başlığı "Dijital Çözümler" yerine aranan ifadeyle (web sitesi, yazılım, rezervasyon; 3 dil); ru QR menü açıklaması 160 karaktere | S | COMPLETED |
| TASK-162 | Blog: yayın grubu 2 (Meta konum ücreti, Google Ads AI Max, e-ihracat, Android doğrulama, KVKK), 3 dil; düzeltmeler kaynağından doğrulandı | M | COMPLETED |
| TASK-163 | GEO: SSS'teki hizmet sayısı SERVICES'ten hesaplanır (12 ve 18 çelişkisi, 3 dil); TechBehemoths profili sameAs ve llms.txt'e eklendi | XS | COMPLETED |
| TASK-164 | GEO: Kuzey Kıbrıs projeleri tek kaynaktan ("KKTC" etiketi): KKTC sayfasının proje listesi, SSS'teki KKTC proje sayısı, proje sayfasında "Bölge: Kuzey Kıbrıs" ve JSON-LD spatialCoverage, llms.txt'te KKTC proje listesi (3 dil); Nexos İstanbul sayfasından çıktı | S | COMPLETED |
| TASK-165 | GEO: Emlak sektör sayfası Kuzey Kıbrıs'a bağlandı (3 dil): giriş paragrafı, başlık "Emlak Firmaları için Web Sitesi ve Yazılım", KKTC sayfasıyla iki yönlü link; KKTC sayfasında proje sayısı ve sektör linkleri | S | COMPLETED |
| TASK-166 | GEO: KKTC sayfası soruyu ilk cümlede cevaplar (3 dil); e-ticaret ve özel yazılım hizmetleri eklendi, KKTC'de tamamlanmış e-ticaret projesi olmadığı açıkça yazılı | XS | COMPLETED |
| TASK-167 | GEO: Web uygulama hizmet sayfasında doğrudan cevap (Türkiye, Next.js, küçük stüdyo) ve Nexos, FurCRM linkleri (3 dil) | XS | COMPLETED |
| TASK-168 | GEO: IndexNow anahtar dosyası ve production deploy sonrası sitemap'i Bing'e bildiren workflow | XS | COMPLETED |
| TASK-169 | GEO: Clutch profil adresi clutch.co/profile/piton-studios (sameAs, llms.txt); Antalya sayfası KKTC işlerini referans göstermiyor, "henüz projemiz yok" notu (3 dil) | XS | IN_REVIEW |
