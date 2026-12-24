# bulut-a · Bulut (ikinci tur)

**Fikir.** Soru: bütün kayıt dükkândaki tek bilgisayarda; o bozulursa ya da siz dükkânda değilseniz ne olur? Cevap iki kare: aynı sipariş bilgisayarda ve telefonda aynı anda (iki vurgulu satır noktalı çizgiyle bağlı) ve her gün alınan sakin bir yedek ekranı (kayıt dükkândan ayrı, internette güvenli bir yerde duruyor). Kapak alt yazısı "bulut"u bir kez, esnaf diliyle açıklıyor.

## Metinler
- Kapak: etiket "Bulut" · "Bütün kaydınız tek bilgisayarda, o bozulursa?" · "Çözümün adı bulut: kayıtlarınız dükkândan ayrı, internette güvenli bir yerde durur." · küçük çizim "Dükkân bilgisayarı - - - Bulut" · "Kaydırın →"
- Kare 2: "Aynı sipariş, aynı anda" · "Bilgisayar kapalıyken de açılır" · başlık "Dükkânda yazın, evden bakın."
- Kare 3: "Google Cloud, Vercel gibi büyük altyapılarda" (düz yazı) · başlık "Her gün yedek, kayıt yerinde." · ekran: "Yedekler", "Her şey yerinde", "Son yedek: bugün 03:00", "Kayıtlarınızın bir kopyası alındı.", gün kutuları 15–21, "Dükkân - - - İnternette güvenli yer".
- Ekran içi örnek veri: "Örnek Oto Yedek Parça", ön fren balatası ₺3.450, akü ₺4.900, silecek ₺640, hava filtresi ₺520. Hepsi uydurma örnek; gerçek firma/müşteri adı yok. (Örnek Mobilya kullanılmadı: crm-a ile çakışıyordu.)

## Bulut sağlayıcıları: kayıt ve kural taraması
a) **Kayıtlarda geçenler** (`src/messages/tr.json`: `servicesList` cloud hizmeti, SSS, `techList`): **Google Cloud ve Vercel** ("Statik ve Next.js projeler ağırlıklı Vercel'de, veri ve özel altyapı gerektiren işler Google Cloud üzerinde barındırılır"). **AWS ajansın kullandığı sağlayıcı olarak geçmiyor**; yalnız SSS'de "Neden AWS yerine Google Cloud?" sorusunda karşılaştırma olarak anılıyor ve cevap Google Cloud'u seçtiğimizi söylüyor. `data.ts`'te hiçbir sağlayıcı adı yok. Bu yüzden AWS eklenmedi; karar Ömer'in (eklenecekse önce ajansın AWS'yi gerçekten kullandığı bir yerde yazılı olmalı).
b) **Resmî kurallar (okundu):**
- Google: https://www.google.com/permissions/logos-trademarks/ ("How to show Google's brand"). Google logosu/G, işletmenin pazarlama materyalinde ya da Google onayı ima edecek biçimde kullanılamaz; ürün ikonu için Partner Marketing Hub hesabı ve onay formu gerekir. Google Cloud'a özel herkese açık marka sayfası bulunamadı (cloud.google.com/terms/trademark, cloud.google.com/partners/brand-guidelines, partnermarketinghub.withgoogle.com/brands/google-cloud/ hepsi 404). Sonuç: ajansın sosyal medya görselinde Google Cloud logosu/ikonu **kullanılamaz** (ortaklık/onay yok).
- Vercel: https://vercel.com/geist/brands . Marka yalnız "sitemiz Vercel'de barındırılıyor" gibi doğru müşteri beyanı için serbest; "ticari ürün/hizmetlerin pazarlama materyalinde Vercel markasını kullanma" yasak; izinli kullanımda atıf cümlesi zorunlu. Ajansın tanıtım gönderisi pazarlama olduğundan logo **kullanılmadı** (izin için brand@vercel.com).
c) Sonuç: logo yok, tek sürüm var (`satir-logolu.png` üretilmedi). Sağlayıcı adları düz yazı ve "gibi" kaydıyla geçiyor; "resmî ortak", "sertifikalı" gibi ilişki ima edilmiyor. Yazılı izin alınırsa logolu sürüm eklenebilir.

## Dış malzeme
Yok. Cihazlar satir-02/cihaz.css (mockups-design.com, Royalty Free), ikonlar elle çizilmiş genel SVG (bulut şekli, monitör; marka ikonu değil), fontlar kitten. Ekranlar HTML/CSS.

## Doğrulayamadıklarım
- "Google Cloud, Vercel gibi büyük altyapılarda": tr.json barındırmayı bu iki sağlayıcıda anlatıyor ama her müşteri projesi böyle kurulmaz; "gibi" kaydı bu yüzden. Yedek, sağlayıcıların günlük otomatik yedeğine dayanıyor (tr.json); "03:00" ve "Her şey yerinde" ekran içi örnek metin, garanti değil.
- "Bilgisayar kapalıyken de açılır" yalnız programı internete taşıyan çözümde doğru.

## Kendi gördüğüm zayıf yerler
- Telefon içinde ikincil meta yazılar ("Şimdi geldi", "Hazır/Teslim") bitmiş karede ~21–22 px; ana değerler (ürün, tutar, "Son yedek") 26 px üstü.
- Kare 2'de telefon Mac'in sağ panelini örtüyor (bilinçli).
- Kapakta alt yazı ile çizim arası boşluk açık bırakıldı.

## Üçüncü tur (inceleme bulguları)
Güncel metinler: kapak alt yazısı "Bulut demek, kayıtlarınızın dükkândan ayrı, internette durması demek." · kare 2 çipleri "Aynı sipariş, aynı anda" / "Dükkân bilgisayarı kapalıyken de açılır" · kare 3 başlığı "Düzenli yedek, ayrı kopya." · sağlayıcı satırı "Kayıtlar Google Cloud gibi büyük altyapılarda durur." (düz yazı, logo yok) · ekran: "Yedek alındı", "Kopyası dükkândan ayrı yerde.", "İnternette ayrı yer". Örnek işletme "Örnek Kırtasiye" (A4 kâğıt ₺780, klasör ₺960, kalem seti ₺240, defter ₺520; hepsi örnek). Takvim python datetime ile doğrulandı (Sal 15 ... Paz 20, Pzt 21; 21 Aralık 2026 Pazartesi). Yedek sıklığı ve sağlayıcı kayıt ayrıntısı tr.json'daki "günlük otomatik yedek, sağlayıcı altyapısı" ifadesine sadık kaldı; "her gün/her şey yerinde" güvencesi kaldırıldı. Vercel çıkarıldı (kayıtlarda ön yüz için).
