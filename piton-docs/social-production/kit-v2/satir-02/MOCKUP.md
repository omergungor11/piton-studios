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
