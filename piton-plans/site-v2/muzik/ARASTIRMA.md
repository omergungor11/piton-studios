# Piton site-v2 müzik ve tık sesi araştırması (2026-12-21)

## Öneri (özet)

- Eski 4 parçanın dördü de Pixabay'de bulundu ve her sayfada lisans "Free for use under the Pixabay Content License" yazıyor. Yani eski dosyalar lisans açısından büyük olasılıkla temiz; sayfa bağlantıları aşağıda.
- Ruh haline en çok uyanlar: eski üçü (Dark Cinematic Documentary, Deep Timelapse Cinematic Documentary, Investigative Ambient Pulse) + yeni alternatiflerden Sub_Clair "Dark Documentary" ve nxtlvl_snds "Dark Cinematic Drone Deep Bass Ambient". "Conservatory at Midnight" ruh haline uymuyor (parlak lofi/bossa, sayfada "AI Generated" etiketi); çıkarmak mantıklı.
- Tık sesi: Kenney "Interface Sounds" paketi, CC0 (atıf gerekmez). 3 aday indirildi. Pixabay'den "Soft UI Click" (Universfield) yedek.
- Risk: Pixabay lisansının tam metninde "web sitesinde arka plan müziği" açıkça anılmıyor (aşağıda). Yasaklar yalnız "tek başına satış/dağıtım", marka/logo, yanıltıcı kullanım vb. Atıf zorunlu değil. Bu yüzden risk düşük ama sıfır değil; mutlak hukuki güvence isteniyorsa CC0 kaynaktan parça seçin (bu turda CC0 müzik aranmadı).

## Lisans metni (kaynaktan okundu)

- Lisans: Pixabay Content License. Özet: https://pixabay.com/service/license-summary/ , tam metin: https://pixabay.com/service/terms/ (son güncelleme: 20 Ekim 2026).
- Özet sayfasından birebir:
  - İzin: "Use Content for free", "Use Content without having to attribute the author (although giving credit is always appreciated by our community!)", "Modify or adapt Content into new works".
  - Yasak: "You cannot sell or distribute Content (either in digital or physical form) on a Standalone basis." ("Standalone means where no creative effort has been applied to the Content"); tanınabilir marka/logo içeren içerik ticari mal/hizmette kullanılamaz; "You cannot use Content in a misleading or deceptive way."; markaya/işletme adına dahil edilemez.
- Özet sayfası müzik veya web sitesinden özel olarak söz etmiyor. "Ticari kullanım" kelimesi de özette geçmiyor; ticari kullanım, yukarıdaki yasak listesi dışında serbest olarak yorumlanıyor. Bu çıkarım benim, doğrulanmış resmi ifade değil.
- Önemli: Siteden parçaları ayrı ayrı indirilebilir dosya olarak sunmayın (Standalone dağıtım yasağı). Oynatıcıdaki dosyalar `public/` altında herkesçe erişilebilir; bu normal bir kullanım, ama "müzik indirme sayfası" gibi sunmayın.
- Sayfalarda "Content ID Registered" görünen parçalar var (aşağıda işaretli). Bu YouTube/sosyal platformlarda içerik talebi riskidir; siteyi etkilemez, ama siteden alınan ekran kaydını/videoyu YouTube'a koyarsanız dikkat edin.

## 1) Eski 4 parçanın durumu

| Eski ad | Gerçek kaynak sayfası | Süre | Yayın | Lisans (sayfada yazan) | Content ID | Durum |
|---|---|---|---|---|---|---|
| Dark Cinematic Documentary (PenguinMusic) | https://pixabay.com/music/ambient-dark-cinematic-documentary-171710/ | 1:41 | 17 Eki 2023 | "Free for use under the Pixabay Content License" | Registered | Doğrulandı (sanatçı: penguinmusic, Oleksandr Stepanov profili). Karanlık/ambient/piyano+yaylı, uygun. |
| Deep Timelapse (Arctsound) | https://pixabay.com/music/ambient-deep-timelapse-cinematic-documentary-308636/ (tam başlık: "Deep Timelapse Cinematic Documentary", ArctSound) | 2:34 | 4 Mar 2025 | aynı | Registered | Doğrulandı. Mood: Dreamy, Relaxing, Suspense. |
| Investigative Ambient Pulse (Nxtlvl Snds) | https://pixabay.com/music/low-drones-investigative-ambient-pulse-forensic-noir-cinematic-drone-456034/ (tam başlık: "Investigative Ambient Pulse Forensic Noir Cinematic Drone", nxtlvl_snds) | 2:45 | 24 Ara 2025 | aynı | Sayfada belirtilmemiş | Doğrulandı. Drone, kasvetli. |
| Conservatory at Midnight (Turning Pages) | https://pixabay.com/music/lofi-conservatory-at-midnight-487570/ (Turning_Pages) | 2:06 | 20 Şub 2026 | aynı | Sayfada belirtilmemiş | Lisans doğrulandı; ama tür lofi/bossa nova, "Bright, Laid Back", etiket "AI Generated". Ruh haline uymuyor. |

Notlar:
- Eşleşmeyi başlık+sanatçı adıyla yaptım. Repodaki eski .ogg dosyalarının içeriğiyle birebir aynı olduğunu ses karşılaştırmasıyla doğrulamadım; dosya adları tek kanıt. Aynı başlıklı farklı yükleme olma ihtimali düşük ama sıfır değil.
- Sürelerin hepsi kısa (1:41 - 2:45); döngüde dikiş yerleri duyulabilir, crossfade önerilir.

## 2) Alternatif parçalar (hepsi Pixabay Content License, atıf gerekmez)

Her satırdaki lisans cümlesi parça sayfasında okundu: "Free for use under the Pixabay Content License".

| Parça | Sanatçı | Süre | Link | Content ID | Ruh hali |
|---|---|---|---|---|---|
| Dark Documentary | Sub_Clair | 4:15 | https://pixabay.com/music/ambient-dark-documentary-647867/ | Registered | Karanlık, gizemli, yavaş "floating"; uzun, döngüye en uygun aday. |
| Dark Cinematic | leberch | 4:08 | https://pixabay.com/music/mystery-dark-cinematic-625070/ | Registered | Gerilimli, ağır, yavaş; sinematik. |
| Dark Cinematic Drone Deep Bass Ambient | nxtlvl_snds | 3:50 | https://pixabay.com/music/ambient-dark-cinematic-drone-deep-bass-ambient-456038/ | Belirtilmemiş | Derin bas drone, siyah zemin hissi; "Heavy & Ponderous" etiketi (yoğun olabilir, kısık çalın). |
| Dark Documentary | leberch | 2:06 | https://pixabay.com/music/ambient-dark-documentary-628700/ | Registered | Sakin, karanlık ambient. |
| Atmospheric Documentary | penguinmusic | 1:34 | https://pixabay.com/music/main-title-atmospheric-documentary-284898/ | Registered | Daha açık/umutlu (Dreamy, Hopeful), karanlığı dengelemek için; yalnız yedek. |
| Minimalist Suspense & Investigative Pulse Cinematic Drone | nxtlvl_snds | 3:00 | https://pixabay.com/music/high-drones-minimalist-suspense-amp-investigative-pulse-cinematic-drone-456036/ | bilinmiyor | Arama listesinde gördüm; parça sayfasını açıp lisansı ayrıca okumadım: lisans bu parça için DOĞRULANMADI (aynı sanatçının diğer sayfaları aynı lisansı gösteriyor). |

Dinleme (ruh hali) değerlendirmesini yapamadım: yalnız sayfa metadatasına (tür, mood, etiket) dayanıyorum. Son seçimi kulakla yapın.

Önerilen çalma listesi: Sub_Clair Dark Documentary, nxtlvl_snds Dark Cinematic Drone (veya eski Investigative Ambient Pulse), eski Dark Cinematic Documentary, eski Deep Timelapse.

## 3) Tık sesi adayları

| Aday | Kaynak | Süre | Lisans | Atıf |
|---|---|---|---|---|
| Kenney `tick_001.wav` (en kısık/kısa; ~0,05 sn, mono 44,1 kHz) | Kenney "Interface Sounds" (Calinou/kenney-interface-sounds yansısı) https://github.com/Calinou/kenney-interface-sounds ; orijinal https://kenney.nl/assets/interface-sounds | ~0,05 sn | CC0 1.0. LICENSE.txt: "License: (Creative Commons Zero, CC0) ... This content is free to use in personal, educational and commercial projects. Support us by crediting Kenney or www.kenney.nl (this is not mandatory)" | Gerekmez |
| Kenney `click_001.wav` (~0,12 sn, mono) | aynı | ~0,12 sn | aynı | Gerekmez |
| Kenney `select_001.wav` (~0,06 sn, stereo) | aynı | ~0,06 sn | aynı | Gerekmez |
| Soft UI Click, Universfield (yedek, indirilmedi) | https://pixabay.com/sound-effects/film-special-effects-soft-ui-click-147352/ | ~1 sn | "Free for use under the Pixabay Content License" (24 Nis 2023) | Gerekmez |

Notlar:
- Kenney dosyaları WAV; siteye koymadan önce ogg/mp3'e çevirip birkaç dB kısmak gerekir (yaptırmadım, paket kurmadım).
- kenney.nl sitesi bot isteklerine 403 verdi; lisansı yansı reposundaki LICENSE.txt'den ve README'den ("Licensed under CC0 1.0 Universal") okudum. Kenney'nin kendi sayfası arama sonucunda da CC0 olarak göründü. Süreleri dosya boyutundan hesapladım, ses editöründe ölçmedim.

## İndirilenler

Konum: `/Users/arlec/Work-Restored/piton-studios/piton-plans/site-v2/muzik/aday/tik/`
- `kenney_tick_001.wav`, `kenney_click_001.wav`, `kenney_select_001.wav`
- `LICENSE_kenney_CC0.txt` (lisans dosyası kopyası)

Müzik dosyaları İNDİRİLMEDİ: Pixabay, otomatik isteklere 403 veriyor (bot koruması) ve indirme tarayıcıdan, büyük olasılıkla giriş/"insan doğrulaması" ile yapılıyor. Dosyaları parça sayfalarından elle indirin. Eski 4 dosya zaten git geçmişinde duruyor (silinmeden önceki halleri), yeniden indirmeye gerek olmayabilir.

## Doğrulanamayanlar

- Pixabay tam lisans metninde (terms, bölüm 5) "web sitesi arka plan müziği" açık ifadesi: bulunamadı/okunamadı; yalnız yasak listesi okundu.
- Eski dosyaların bu sayfalardaki parçalarla ses olarak aynılığı.
- nxtlvl_snds "Minimalist Suspense..." parçasının sayfa düzeyinde lisansı.
- Ses kalitesi ve döngü uygunluğu (dinlenmedi).
