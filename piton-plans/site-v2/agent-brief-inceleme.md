# site-v2 iç sayfa inceleme ve düzeltme brief'i (2026-12-21)

## Durum
İç sayfalar 18 Aralık gecesi anasayfa motoruna taşındı. Ömer baktı ve şunu söyledi: **"İç sayfalarda genel olarak anasayfadan
tasarım olarak kopmalar görüyorum."** Senin işin kendi sayfa grubunu bir tasarımcı/UI gözüyle incelemek, anasayfadan koptuğu
yerleri bulmak, düzeltmek ve her düzeltmeyi öncesi/sonrası ekran görüntüsüyle belgelemek. Sonuçlar tek bir öncesi/sonrası
panelinde Ömer'e gösterilecek.

## Önce oku
1. `piton-plans/site-v2/agent-brief-motor.md`: "Ömer'in tasarım kararları", "Değişmez", "Motor notları", "Çalışma ortamı".
   Oradaki kurallar burada da geçerli; çeliştiği yerde bu dosya geçerli.
2. `src/components/home-v2/sections.tsx` (anasayfa bölümleri) ve `src/components/home-v2/inner/shell.tsx` (ortak iskelet).
3. Kendi sayfa dosyaların.

## Ölçüt: anasayfa
Anasayfa `http://localhost:3000/tr`. Önce onu aç, baştan sona kaydır, 4-5 noktada ekran görüntüsüne bak (en çok 5). Şunları not et:
başlık boyutları ve satır aralığı, bölüm etiketleri (`section-label`), kenar boşlukları ve sütun hizaları, bölümler arası dikey
boşluk, satır listelerinin (hizmetler) oranı, koyu/açık yüzey geçişleri, buton ve bağlantı biçimi, öğelerin ekrana giriş biçimi.
Bir iç sayfa bölümü anasayfadaki karşılığıyla yan yana konduğunda "aynı siteden" görünmeli.

Kopma sayılan şeyler (örnek, liste kapalı değil):
- Metnin ekrandan taşması, kesilmesi, hizasız sütun, anasayfadakinden farklı kenar boşluğu.
- Aynı görevdeki başlığın farklı boyutta olması; bir bölümde dev başlık, yanındakinde küçük başlık.
- Düz, işlenmemiş liste ya da tablo: anasayfada satırların numarası, sahnesi, oku, hover durumu varken iç sayfada çıplak metin.
- Boş kalan büyük alanlar, sıkışık bölümler, bölüm ritminin bozulması.
- Şablon hissi: her bölümde aynı kart ızgarası; ya da tersine, anasayfa bölümlerinin sırasıyla aynen kopyalanması.
- Anasayfada olmayan kart, çip, kenarlık, gölge, renk.
- Giriş hareketi olmayan (aniden beliren) ya da anasayfadan farklı davranan öğeler.

## İş akışı
1. **Öncesi:** hiçbir dosyaya dokunmadan kendi sayfalarının 1440×900 ekran görüntülerini al (ilk ekran + sorunlu gördüğün yerler).
   Kaydet: `piton-plans/site-v2/shots/karsilastirma/<paket>/NN-<kisa-ad>-once.jpeg` (jpeg, kalite 55).
   Sayfa açılırken üçgen geçişi ~2,5 sn sürer; bekleyip öyle çek. Her görüntünün URL'sini ve kaydırma konumunu (scrollY) not et.
2. **İncele:** bulguları yaz (sorun, neden kopma, anasayfadaki karşılığı).
3. **Düzelt:** yalnız kendi dosyalarında. Küçük yama değil gerçek düzeltme; ama içerik, URL, SEO, JSON-LD değişmez.
4. **Sonrası:** aynı URL ve aynı konumdan (içerik kaydıysa aynı bölümden) `NN-<kisa-ad>-sonra.jpeg`. Görüntüye gerçekten bak;
   düzelmediyse devam et. 390×844'te de taşma olmadığını kontrol et (görüntü kaydetmen gerekmez).
5. **Kayıt:** `piton-plans/site-v2/shots/karsilastirma/<paket>/bulgular.json`:
   ```json
   { "paket": "<paket>", "ozet": "iki üç cümle, sade Türkçe",
     "bulgular": [ { "sayfa": "/tr/...", "baslik": "kısa ad", "sorun": "ne kopuktu", "cozum": "ne yapıldı",
                     "once": "01-xxx-once.jpeg", "sonra": "01-xxx-sonra.jpeg" } ],
     "karar_bekleyen": ["Ömer'in karar vermesi gereken şeyler"], "ana_oturuma": ["ortak dosyada gördüğün sorunlar"] }
   ```
   En çok 8 çift; en önemlilerini seç. Metinler jargon içermesin, Ömer okuyacak.

## Sınırlar
- Yalnız görevinde sayılan dosyalara yaz. Paralel 7 agent aynı çalışma kopyasında. **Git yok, paket yok, `pnpm build` yok,
  `.next` silme yok, process öldürme yok.** Tanımadığın değişikliği geri alma.
- Salt okunur: `runtime/**`, `shell.tsx`, `inner.css`, `sections.tsx`, `chrome.tsx`, `home-v2*.css`, `project-v2.css`, `src/i18n/**`,
  `src/lib/**`, `src/messages/{tr,en,ru}.json`. Sorun oradaysa kendi CSS'inde çöz ya da `ana_oturuma` alanına yaz.
- `src/messages/v2/inner/{tr,en,ru}.json` ortak: yalnız görevinde izin verilen anahtarın altını değiştir, başka anahtara dokunma.
- Motorun var olan dilini kullan (anasayfanın sınıfları, `data-reveal`, `Steps`, `surface-white`, `btn-glass`, `text-link`).
  Yeni efekt kütüphanesi, yeni renk, yeni kart türü yok. Sayfaya özel yerleşim CSS'i serbest.
- Türkçe metinde doğru karakter (ı ğ ü ş ö ç İ). Yeni metin gerekiyorsa 3 dilde. Uydurma rakam, müşteri, yorum yok.
- Skill kullanabilirsin (`impeccable` critique, `emil-design-eng`); soru sormanı isterse sorma, makul kararı ver ve raporla.
- Tarayıcı: chrome-devtools MCP, `new_page` + `isolatedContext: "<paket>"`, bitince sayfanı kapat. Arkada süreç/bekleme döngüsü bırakma.

## Kabul
Yatay taşma yok (1440 ve 390), console hatası yok, tek `<h1>`, `pnpm typecheck` + `npx eslint <kendi dosyaların>` +
`pnpm content:check` temiz. Doğrulamadığını doğrulanmış gibi yazma.

## Rapor (kısa, Türkçe)
`bulgular.json` yolu, değişen dosyalar, doğruladıkların, doğrulamadıkların, karar bekleyenler.
