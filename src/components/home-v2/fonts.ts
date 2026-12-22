import localFont from 'next/font/local';

/**
 * /v2 prototipi: taslağın yazı tipleri (Outfit başlık, Inter gövde). Her aile latin + latin-ext iki dosyadır
 * (Türkçe ğ ş ı İ latin-ext'te); `home-v2.css` yığını `var(--hv2-outfit)` / `var(--hv2-inter)` ile kullanır
 * (`.hv2` kökünde tanımlı, bkz. home-v2-site.css). Yalnızca bu rotada yüklenir.
 * -latin-ext dosyaları küçültülmüştür (pyftsubset): U+0100-017F, Romence/Azerice ekleri, birleştirme
 * işaretleri ve para birimleri (U+20A0-20C0). Aralık dışı harf sistem yazısına düşer.
 * next/font seçenekleri statik literal olmalı, bu yüzden her çağrıda ayrı yazıldı.
 */
const outfitLatin = localFont({ src: './fonts/Outfit-latin.woff2', variable: '--hv2-f-outfit', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: false });
const outfitExt = localFont({ src: './fonts/Outfit-latin-ext.woff2', variable: '--hv2-f-outfit-ext', weight: '100 900', style: 'normal', display: 'swap', preload: false });
const interLatin = localFont({ src: './fonts/Inter-latin.woff2', variable: '--hv2-f-inter', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: false });
const interExt = localFont({ src: './fonts/Inter-latin-ext.woff2', variable: '--hv2-f-inter-ext', weight: '100 900', style: 'normal', display: 'swap', preload: false });
// Kiril (ru): Outfit'te Kiril yok; başlıkta ona en yakın geometrik aile Geologica, gövdede Inter'in Kiril alt kümesi.
// unicode-range sayesinde dosyalar yalnız sayfada Kiril harf varsa iner.
const geologicaCyr = localFont({ src: './fonts/Geologica-cyrillic.woff2', variable: '--hv2-f-head-cyr', weight: '100 900', style: 'normal', display: 'swap', preload: false, adjustFontFallback: false, declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }] });
const interCyr = localFont({ src: './fonts/Inter-cyrillic.woff2', variable: '--hv2-f-inter-cyr', weight: '100 900', style: 'normal', display: 'swap', preload: false, adjustFontFallback: false, declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }] });

export const hv2FontClassName = [outfitLatin, outfitExt, interLatin, interExt, geologicaCyr, interCyr].map((font) => font.variable).join(' ');
