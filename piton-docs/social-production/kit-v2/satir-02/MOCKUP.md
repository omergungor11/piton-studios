# Cihaz mockup'ları

Kaynak: mockups-design.com — `MD942_Free_iPhone16_Mockup` (5 numaralı sahne, önden) ve
`MD254_Free_MacBook_Pro_Mockup` (1 numaralı sahne, önden).

**Lisans (Royalty Free, `MD_Licence.pdf`):** ticari ve müşteri işlerinde, sosyal medya dahil dijital kullanımda serbest;
atıf zorunlu değil. PSD ya da açık (düzenlenebilir) biçimde **dağıtılamaz**, yalnız düzleştirilmiş görsel yayınlanır.
Bu yüzden `satir-02/mockup/` klasörü (PSD'den çıkarılan katmanlar) `.gitignore`'da; repoya yalnız yerleşim kodu girer.

## Yeniden üretme

PSD'ler repoda yok. Zip'leri bir klasöre açın (`<kök>/mock/iphone/…`, `<kök>/mock/macbook/…`), sonra:

    python3 -m venv psdenv && psdenv/bin/pip install psd-tools
    psdenv/bin/python satir-02/mockup-cikar.py <kök> satir-02/mockup

Yerleşim ölçüleri `cihaz.css` içindeki yorumlarda.

## MacBook Pro, uzay grisi (`.macbook.m2`, 2026-12-21)

Kaynak: MockupHive `M8763 laptop-screen-display-mockup` (.psdt, Ömer indirdi). Hizmet satırlarında kullanılıyor; proje
gönderileri eski MacBook'ta kaldı. Çıkarma: `.psdt`'deki `[LAPTOP COLOR*]`/`[LENS COLOR]` dolguları birleştirilir,
`Midtone` (multiply) ve `Light` (linear dodge) gövdeye uygulanır, `Light`'ın ekran dörtgeni `macbook2-isik.png` olur;
yarı çözünürlükte `satir-02/mockup/macbook2-*.png` (gitignore'da).

**Lisans: yazılı olarak doğrulanmadı.** Zip'te lisans metni yok (yalnız "Gift for You.pdf"). mockuphive.com/licenses
yalnız ikonları kapsıyor; anasayfadaki plan listesinde Free dahil her planda "Commercial license included" yazıyor ama
mockup'a özgü madde bulunamadı. Yayından önce ürünün indirme sayfasındaki lisansı ya da MockupHive desteğinin yazılı
cevabını buraya ekleyin. PSD/katman dağıtılmaz (kural diğer mockup'larla aynı).
