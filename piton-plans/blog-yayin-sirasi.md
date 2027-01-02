# Blog yayın sırası (PR #4'te bekleyen yazılar)

22 Aralık 2026'da 25 yazı kaynaklarıyla karşılaştırıldı: 5'i yayına hazırlandı (grup 1), 17'si düzeltmeyle yayınlanacak,
3'ü elendi. Yazılar `claude/project-thread-pa0560` dalında duruyor (PR #4).

## Kurallar

- PR #4 bütün olarak merge edilmez. Her grup `main`'den açılan ayrı bir dalda, ayrı PR ile çıkar.
- Aşağıdaki düzeltmeler TR metin üzerinden yazıldı; aynı düzeltme **en ve ru dosyalarında da** yapılır.
- Düzeltmeler ön incelemeden geliyor. **Uygulamadan önce verilen kaynağı aç ve doğrula.** Grup 1'de önerilen bir düzeltme
  yanlış çıktı: ceza indirimi için eski kanun metnine dayanıyordu.
- `date` yayın günü olur. Metindeki "bugün", "kalan süre", "yaklaşıyor" gibi ifadeler o güne göre okunur.
- Yayında olmayan yazıya link bırakılmaz. Grup sırası buna göre kuruldu; sıra değişirse linkler yeniden taranır.
- Her yazı için 3 MDX + `blog-visuals/art/<anahtar>.tsx` ve `-figure.tsx` + `art-keys.ts` ve `index.tsx` kaydı taşınır.
- Grup merge edilince PR #4 dalına `main` alınır; aynı dosyada çakışma çıkarsa `main`'deki sürüm geçerlidir.

## Durum

| Grup | Hedef | Yazılar | Durum |
| --- | --- | --- | --- |
| 1 | 31 Aralık 2026'dan önce | e-Arşiv, e-ticaret cezaları, yorum ve indirim kuralları, WhatsApp ücretleri, erişilebilirlik | Yayında |
| 2 | Ocak 2027, ilk hafta | Meta konum ücreti, Google Ads AI Max, e-ihracat, Android doğrulama, KVKK | PR açık (28 Aralık 2026) |
| 3 | Ocak 2027, ikinci hafta | Google yapay zekâ kontrolü, Search Console tıklamaları, robots.txt sinyali, yapay zekâ içeriği kuralları | Bekliyor |
| 4 | Ocak 2027, üçüncü hafta | ChatGPT reklamları, alışveriş ajanları, AI Modu reklamları, Efsane Cuma dersleri, mobil uygulama trendleri | Bekliyor |
| Tek | 24 Aralık 2026 | 2026'da arama davranışı (ömer'in isteğiyle sıra dışı) | Yayında |
| Tek | 2 Ocak 2027 | 2026'da bot trafiği (ömer'in isteğiyle sıra dışı) | PR açık |
| 5 | Ocak 2027 sonu | Yapay zekâ eylem planı, AB yapay zekâ yasası, soft navigation | Bekliyor |

## Elenenler

| Yazı | Neden |
| --- | --- |
| `kasim-indirimleri-e-ticaret-hazirlik-rehberi` | 27 Kasım'da geçti; 30 gün ve 10 gün kuralını çelişkili anlatıyor. Eylül 2027 için yeniden yazılabilir. |
| `google-kasim-2026-core-update-kara-cuma` | Güncelleme Kasım'da bitti; başlık ve kontrol listesi geçersiz. |
| `organik-tiklama-orani-dususu-2026-aralik-core-update` | Aralık güncellemesi 2-18 Aralık'ta tamamlandı, yazı "öncesi" diye kurulmuş. Konu grup 3'teki Search Console yazısıyla örtüşüyor. |

Bu üçüne giden linkler, onları içeren yazılar yayınlanırken kaldırılır (`efsane-cuma`, `search-console-yapay-zeka-tiklamalari`).

## Grup 2

Uygulandı (28 Aralık 2026). Kaynak kontrolü: Meta oranı Meta yardım sayfası (ikincil: Digital Applied) ve DHV kararı; AI Max
%7 Google'ın DSA yazısı; Sackett analizi Ağustos 2025, perakende testleri ve Mantica verisi PPC Land 8 Kasım 2025;
genelge madde 14/15, 18, 19; StatCounter dünya Kasım 2026 %72,06 (Avrupa güncel değil, grafikten çıkarıldı);
1 milyon TL kararı Erdem & Erdem bülteni. Android yazısındaki mobil trendler linki, yazı yayında olmadığı için kaldırıldı.

**meta-reklamlari-konum-ucreti-yapay-zeka-2026** (zorunlu düzeltme)
- Türkiye oranı 31 Aralık 2026'ya kadar %5, 1 Ocak 2027'den itibaren %2,5
  ([Meta](https://www.facebook.com/business/help/1238737454289085)). Yazıda %5 geçen her yer düzelir: description, özet, SSS,
  StatGrid, grafik, tablo, alt/caption, sonuç.
- 45.000 TL örneği: 2026'da yaklaşık 2.250 TL, 2027'de yaklaşık 1.125 TL.
- Ücret faturada ayrı satırda, bütçeye dahil değil ve Ads Manager raporlarında görünmüyor. "Kara Cuma haftasında" → "Kampanya haftasında".

**google-ads-ai-max-gecisi-kobi-rehberi** (büyük düzeltme, 31 Ocak 2027'den önce)
- %7, %14'ün yerine geçmedi: tüm özellikleri kullanan perakende dışı kampanyaların yalnız arama terimi eşleştirmeye göre farkı
  ([Google](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/)). Grafiği ve "%7" istatistiğini sil, cümleyi buna göre yaz.
- "%99" istatistiğini ve "gösterimlerin %99'u hiç dönüşüm getirmedi" cümlesini sil (tek ajansın LinkedIn yorumu). Diğer testler 2025 tarihli olarak anılır.
- Ekle: otomatik taşınan kampanyalarda son URL genişletme varsayılan kapalı, DSA geçişinde açık geliyor.
- "Google Ads mi SEO mu" → "Google Ads mı SEO mu".

**e-ihracat-destekleri-2027-yeni-kurallar** (ciddi düzeltme)
- Genelge madde 18, firmanın kendi sitesini değil hedef ülkedeki **yurt dışı pazaryerinde** mağaza açmayı destekliyor. "Kendi mağazası" geçen yerler ve tablo satırı düzelir.
- Influencer ve çevrim içi satış aracısı giderlerinin **her biri** üst limitin %20'sini geçemez.
- Pazaryeri komisyonları için ayrı destek var (madde 19); "Komisyonu destek kalemi sanmak" maddesi buna göre yazılır.
- E-ihracat BarChart'ı iki farklı kaynağı karıştırıyor, kaldır.

**android-gelistirici-dogrulamasi-2027-apk**
- "bugün başlamak… ancak yetiyor" → "bugün başlasanız bile numara gecikebilir; beklemeden başvurun". "ocak ayından önce" (3 yer) → "mümkün olan en kısa sürede".
- "Yani kalan yüzde 1'lik kısım…" çıkarımını sil. StatCounter grafiğinde ayları eşitle.

**kvkk-veri-ihlali-tedarikci-veri-isleyen-2026**
- "Üç ayda yüzü aşan bildirim" → "Eylül başından kasım başına yüzü aşan bildirim".
- 1 milyon TL'lik kararın yanına: "(bu karar bir tedarikçi ihlaliyle değil, verilerin dayanaksız SMS ve aramada kullanılmasıyla ilgiliydi)".

## Grup 3

**google-yapay-zeka-kontrolu-ai-bakisi-ai-modu**
- Rapor 1 Aralık 2026'dan beri tıklama ve tıklama oranını da gösteriyor ([Google](https://support.google.com/webmasters/answer/16984139?hl=en)).
  Özet, SSS ve "Olmayan" listesi düzelir; eksik kalanlar yalnız ortalama konum ve tek tek sorgu.

**search-console-yapay-zeka-tiklamalari-ai-bakisi**
- Paydaki artış büyük ölçüde klasik gösterimlerin düşmesinden (%41); yapay zekâ gösterimleri yaklaşık %9 arttı. "Bizim okumamız şu" ve "hızla arttı/büyüdüğünü" ifadeleri düzelir.
- "Çekiliş…" bulgusu Search Engine Journal'daki Lily Ray analizinden. "sitenin editörüne" → "Search Engine Roundtable editörüne".
- `organik-tiklama-orani-dususu` linkini kaldır.

**yapay-zeka-egitimi-ortak-robots-txt-sinyali** (1 Şubat 2027'den önce)
- Başlıkta "tek satırla" → "tek kuralla". Cloudflare verisi Ağustos 2025 tarihli, metinde belirt.
- Bing geçiş ayarı 15 Aralık için duyurulmuştu; açılıp açılmadığını kontrol et.

**google-yapay-zeka-icerigi-kalite-kurallari**
- %80 verisi Semrush'a ait değil, üç aracı derleyen haberden ([SER](https://www.seroundtable.com/over-80-of-google-searches-have-ai-overviews-42372.html)). Metin, StatGrid notu ve grafik düzelir.
- "Tıklamalar tarafında ise veri henüz zayıf" → Search Console artık gösteriyor; Search Console yazısına link.
- Başlıktaki "spam güncellemesi bitti" → "Google ve yapay zekâ içeriği: kurallar netleşti". "Manuel işlemler artıyor mu?" kutusunu sil (kaynaksız).

## Grup 4

**chatgpt-reklamlari-turkiye-rehberi** (büyük düzeltme)
- 63 değil 89 ülke ([OpenAI](https://openai.com/tr-TR/index/chatgpt-ads-expands-26-new-countries/)); özet, StatGrid, gövde ve grafik düzelir.
- Türk lirası destekleniyor, asgari günlük bütçe 365 TL ([yardım](https://help.openai.com/en/articles/20001210-create-campaigns-for-chatgpt-ads)).
- Ürün akışlı kampanyalarda bölge ve posta kodu da hedeflenebiliyor. "TÜİK yalnızca bu üç yaş grubunun oranını yayımladı" → "Grafikte en yüksek üç yaş grubu gösteriliyor".

**yapay-zeka-alisveris-ajanlari-e-ticaret**
- Panel rakamları güncel sayfayla uyuşmuyor ([First Page Sage](https://firstpagesage.com/seo-blog/agentic-commerce-statistics/)); güncelle ya da çıkar (kaynak bir SEO ajansı, zayıf).
- "Bu yazının yazıldığı tarihte" → ay ve yıl yaz. "bıraktıranların" → "bırakanların".

**google-ai-mode-reklamlari-turkiye**
- Brezilya ve Meksika 16 Aralık'ta açıldı (ikincil kaynak: [Hello Partner](https://hellopartner.com/google-brings-ai-mode-ads-to-brazil-and-mexico/)); "plan" anlatımı, SSS ve grafik düzelir. Birleşik Krallık'ın durumunu kontrol et.

**efsane-cuma-2026-e-ticaret-dersleri** (Ocak sonundan önce)
- Ödeme tablosu başlığında 2024 → 2025. "39.916.524 TL'ye kadar" → "mecraya ve ihlale göre 39.916.524 TL'ye kadar". `kasim-indirimleri` linkini kaldır.

**turkiye-mobil-uygulama-trendleri-2026-isletmeler**
- "Kullanıcı uygulamayı daha sık açıyor, ama her seferinde daha kısa kalıyor." → "Toplam oturum sayısı artıyor, ama oturumlar dünya ortalamasından kısa."

## Grup 5

**turkiye-yapay-zeka-eylem-plani-kobiler**
- %72,3 / %66,4 / %65,4 yalnız yapay zekâ kullanmayı **düşünen** girişimlere ait. Özet, grafik başlığı ve caption düzelir.

**ab-yapay-zeka-yasasi-chatbot-seffaflik-kurallari**
- 2 Aralık 2026 süresi doldu, ifadeler geçmiş zamana alınır. Eurostat 2026: AB %32,5, Türkiye %14 ([Eurostat](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises)); metin ve grafik yenilenir.

**soft-navigation-core-web-vitals-spa** (Mayıs 2027'den önce)
- "bir sonraki CrUX sürümünde… bekliyor" → 8 Aralık'ta yayımlanan Kasım verisi ([sürüm notları](https://developer.chrome.com/docs/crux/release-notes)).
