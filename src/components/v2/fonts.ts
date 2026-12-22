import localFont from 'next/font/local';
import { Inter, Onest } from 'next/font/google';

/**
 * site-v2 yazı tipleri (anasayfa /v2 ile aynı dosyalar: home-v2/fonts).
 * - Outfit (başlık) + Inter (gövde), latin + latin-ext: Türkçe ve İngilizce.
 * - Bu dosyalarda Kiril yok. /ru bilinçli bir eşle çalışır: Onest (Outfit'e yakın geometrik grotesk, Kiril'i
 *   baştan tasarlanmış) başlıkta, Google Inter (Kiril alt kümesi) gövdede. Yığın `:lang(ru)` ile değişir
 *   (src/styles/v2/tokens.css).
 * - Kiril dosyaları `preload: false`: @font-face unicode-range'i yüzünden tarayıcı onları yalnız Kiril metin
 *   (ya da /ru'da Onest) gerçekten çizildiğinde indirir; tr/en sayfaları indirmez.
 * next/font seçenekleri statik literal olmalı, bu yüzden her çağrı ayrı yazıldı.
 */
const outfitLatin = localFont({ src: '../home-v2/fonts/Outfit-latin.woff2', variable: '--v2-f-outfit', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: false });
const outfitExt = localFont({ src: '../home-v2/fonts/Outfit-latin-ext.woff2', variable: '--v2-f-outfit-ext', weight: '100 900', style: 'normal', display: 'swap', preload: false });
const interLatin = localFont({ src: '../home-v2/fonts/Inter-latin.woff2', variable: '--v2-f-inter', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: false });
const interExt = localFont({ src: '../home-v2/fonts/Inter-latin-ext.woff2', variable: '--v2-f-inter-ext', weight: '100 900', style: 'normal', display: 'swap', preload: false });

const onest = Onest({ subsets: ['cyrillic', 'latin'], weight: 'variable', variable: '--v2-f-onest', display: 'swap', preload: false });
const interCyrillic = Inter({ subsets: ['cyrillic'], weight: 'variable', variable: '--v2-f-inter-cyr', display: 'swap', preload: false });

export const v2FontClassName = [outfitLatin, outfitExt, interLatin, interExt, onest, interCyrillic]
  .map((font) => font.variable)
  .join(' ');
