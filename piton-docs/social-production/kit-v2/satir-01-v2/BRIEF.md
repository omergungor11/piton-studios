# Satır 01 · Müşteri yolu — üretim brief'i (A · Sahne)

Instagram/Facebook profilinde yan yana duracak **3 carousel gönderisi**. Her gönderi 3 kare (4:5, 1080×1350) + 1 story (1080×1920).
Dil: yeni Piton sitesi (site-v2). Siyah zemin, sitenin kendi WebGL küresi, Outfit başlık + Inter metin, kırmızı #c4202f yalnızca tek nokta.

Satırın hikâyesi küreyle anlatılır. Profilde üç kapak yan yana durunca kürenin hâli soldan sağa değişir:

| Gönderi | Kürenin hâli | Sahne görseli | Anlam |
|---|---|---|---|
| 1 · Sorun | dağılıyor, üçgenler dökülüyor | `dokulen-feed.jpg` / `dokulen-story.jpg` | ziyaretçi siteden düşüyor |
| 2 · Yöntem | tel kafes, şekilleniyor | `sekil-feed.jpg` / `sekil-story.jpg` | yolu kuruyoruz |
| 3 · Kanıt | bütün, pürüzsüz | `butun-feed.jpg` / `butun-story.jpg` | çalışan site |

Ek görseller (`assets/`):
- `eksik-feed.jpg`: aynı küre, ortasında bir yaması eksik. Yakın plan ve açıklama karesi için.
- `ambalaj-cini-desktop.webp`: 1440×810, Ambalaj Çini masaüstü ekranı.
- `ambalaj-cini-mobile.webp`: 860×1856, Ambalaj Çini mobil ekranı.
- `mark_portrait.webp`: 1200×1680, sitenin kendi üçlü telefon görseli.
- `mark-white.svg`: "p" işareti.

Sahne kareleri 2160 px genişliğindedir. Yakın plan için ölçeklenebilir, ama en fazla 2× büyütülür (`scale(2)` ya da `width:2160px`).

## Değişmez kurallar

1. **Ortak dosyalar.**
   - `base.css`'i kullan, değiştirme. Ek stili kendi HTML'inin `<style>`'ına yaz.
   - Çerçeve her karede aynıdır: `.wordmark` "piton", feed karelerinde `.count` "n / 3" ve `.foot`.
   - Foot düzeni: işaret, `.no` gönderi numarası (01/02/03), "Müşteri yolu", ve `.end`'de feed'in 1. ve 2. karesinde "Kaydırın".
2. **Metin nesnenin üstüne binmez.** Başlık ve gövde, kürenin ya da ekran görüntüsünün üstüne gelmez.
   - Nesneyle metin arasında en az 60 px boşluk bırak.
   - Gerekirse sahneyi `transform: translate/scale` ile kaydır ve karartma (`veil-*`) kullan.
3. **Ekran görüntüsü kuralları.**
   - Müşteri ekran görüntüsü büyütülmez, döndürülmez, eğilmez, bulanıklaştırılmaz.
   - Gösterim genişliği kaynak genişliğinden büyük olamaz: masaüstü ≤ 1440 px, mobil ≤ 860 px.
   - Çerçeve sade olur: ince koyu kenarlık ve hafif gölge. Sahte cihaz çentiği ya da Apple çerçevesi kullanılmaz.
4. **Tipografi.**
   - Rolleri kullan: `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-body`, `.t-small`, `.t-note`.
   - En küçük font 20 px.
   - Başlık sola hizalı, cümle düzeninde. BÜYÜK HARF etiket kullanma, başlık üstüne gereksiz etiket koyma.
   - Vurgu sitenin imzasıyla yapılır: cümlenin "henüz okunmamış" kısmı `.later` (gri). Bunu bir karede bir kez kullan.
   - Tek kelimeyi renklendirmek, italik yapmak yasak.
5. **Numara yalnız sıralı içerikte.** 01–04 numaralandırma yalnız gerçekten sıralı içerikte kullanılır (Yöntem adımları).
   - Sorun'un dört kayıp noktası sıralı değil; numara yerine konumla (açıklama çizgileri) anlatılır.
6. **Uydurma yok.** Sayı, müşteri, sonuç uydurulmaz. Ambalaj Çini için kullanılabilecek doğrulanmış bilgiler:
   - Bilecik merkezli, ambalaj ve temizlik ürünleri satan bir e-ticaret sitesi.
   - Vitrin ve yönetim paneli tek sistemde: katalog, kampanya, sepet, sipariş ve kargo takibi. Panelde stok, sipariş, kargo, fatura, CRM.
   - Kart ödemesi PayTR ile, kargo DHL entegrasyonuyla. Kargo durumu sipariş durumuyla eşleşir.
   - 2022'de yayına girdi, 2026'da yeniden geliştirildi.
7. **Story.**
   - Güvenli alan: üst 270, alt 672, yan 72 (base.css ayarlı).
   - Story'de `.count` yok. Story, gönderiyi profile çağıran kısa bir versiyondur.
8. **Türkçe.** Doğru karakterlerle yaz (ı ğ ü ş ö ç İ). Kısa, düz ve somut cümle kur. Satış dili ve ünlem kullanma.

## Kareler

### 1 · Sorun (`posts/1-sorun.html`), id önekleri `1-sorun-`
- **s1 kapak.** `posts/_ornek.html` kapağı başlangıç noktasıdır, onu bitir ve iyileştir.
- **s2 "Dört kayıp noktası".** Bu satırın imza karesi.
  - Küre (`eksik-feed.jpg` veya `dokulen-feed.jpg`, yakın plan) ortada.
  - Kürenin dört noktasından ince açıklama çizgileri (SVG, 1.5 px, `--ink-2`) dört köşeye uzanır.
  - Uçlarda kısa etiket ve tek satır soru: Dikkat (ne yaptığınız ilk ekranda anlaşılıyor mu?), Güven (gerçek işler ve iletişim görünür mü?), Aksiyon (her sayfada tek net adım var mı?), Ölçüm (talepler kaynağıyla görünüyor mu?).
  - Çizgi başlangıcında küçük nokta, uçta kısa yatay kırılım olsun. Teknik çizim ya da blueprint hissi versin, kalabalık olmasın.
- **s3 "İyi haber: dördü de düzeltilebilir."**
  - Büyük `.later` cümle ve kısa bir alt cümle: "Sıradaki gönderide nasıl kurduğumuzu anlatıyoruz."
  - Görsel sakin olsun; dökülen üçgenlerden yakın bir parça ya da boşluk.
- **story** (`1-sorun-story`).

### 2 · Yöntem (`posts/2-yontem.html`), id önekleri `2-yontem-`
- **s1 kapak.** Sahne `sekil-*`. Başlık: "Önce yol, sonra tasarım."
- **s2 "Dört adımda müşteri yolu".** İmza karesi.
  - Karenin içinden geçen tek ince eğri: sitenin ışık şeritlerini andıran SVG path, beyazdan şeffafa gradient, çok hafif prizma tonu.
  - Üstünde sırayla 4 düğüm: 01 Keşif, 02 Yapı, 03 Tasarım ve geliştirme, 04 Ölçüm. Her birinin altında tek cümle:
    - Keşif: işinizi, müşterinizi ve bugünkü sitenizi birlikte inceliyoruz.
    - Yapı: sayfaları ziyaretçinin sorularına göre sıralıyoruz.
    - Tasarım ve geliştirme: hızlı, mobil öncelikli, aramada bulunan site.
    - Ölçüm: arama, WhatsApp ve form talepleri kaynağıyla görünür.
  - Arkada `sekil-feed.jpg` çok kısık (opacity ≈ 0.25) olabilir.
- **s3 "Telefonda da aynı yol."**
  - `ambalaj-cini-mobile.webp` sade telefon çerçevesinde, en fazla 860 px kaynaktan küçültülerek kullanılır.
  - Kısa cümle: "Her adım tek elle, birkaç dokunuşla."
  - Sahnenin karanlığında, ince bir ışık çizgisi s2'deki yolun devamı gibi telefona ulaşabilir.
- **story** (`2-yontem-story`).

### 3 · Kanıt (`posts/3-kanit.html`), id önekleri `3-kanit-`
- **s1 kapak.** Sahne `butun-*`. Bütün küre.
  - Başlık önerisi: "Sipariş, ödeme ve kargo tek yolda." Altında "Bir örnek: Ambalaj Çini."
- **s2 proje.**
  - `ambalaj-cini-desktop.webp`: sade koyu tarayıcı çerçevesinde, 1440 kaynaktan küçültülmüş.
  - Önüne taşan `ambalaj-cini-mobile.webp`.
  - Yanında ya da altında doğrulanmış bilgiler, 3–4 kısa satır: Vitrin, Ödeme (PayTR), Kargo (DHL, sipariş durumuyla eşleşir), Panel.
  - Proje adı ve sektör.
- **s3 iletişim.**
  - Bütün küre (`butun-feed.jpg`) üstte ya da arkada.
  - "Sıra sizin sitenizde." Altında `hi@pitonstudios.com` büyük (`.t-h1` boyutunda), `pitonstudios.com` ve tek cümle: "Adresinizi gönderin, müşteri yolunuza birlikte bakalım."
  - Bu karede `.end` yok.
- **story** (`3-kanit-story`).

## Teknik

- Her gönderi tek HTML dosyası. İçinde 4 adet `.post` olur: s1, s2, s3 ve `.post.story`.
  - `data-id` değerleri: `<önek>s1`, `<önek>s2`, `<önek>s3`, `<önek>story`.
  - Yollar: `../base.css`, `../assets/...`. Yapıyı `posts/_ornek.html` ile aynı kur.
- Aynı klasöre `posts/<ad>.json` yaz. Alanlar:
  - `{ "caption": "...", "alt": ["s1 alt", "s2 alt", "s3 alt", "story alt"] }`
  - Caption 2–4 kısa paragraf olsun, satırın devamına işaret etsin, hashtag yok.
- Render ve denetim: `node render.mjs posts/<ad>.html`, `satir-01-v2` klasöründen çalıştır.
  - PNG'ler `out/<id>.png` olarak çıkar. "Temiz." görmeden bitirme.
- **Gözle denetim zorunlu.** Her PNG'yi Read ile aç ve bak. Script kompozisyonu, boşluk dengesini ve metnin nesneye yakınlığını göremez.
  - Kendine şunu sor: "Bu kare sitenin içinden çıkmış gibi mi, yoksa şablon gibi mi?"
  - En az 2 tur düzelt.
