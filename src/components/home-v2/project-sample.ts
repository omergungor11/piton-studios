/**
 * Proje sayfası örneği (dev-only, /v2/[slug]): yalnız Türkçe, metinler `works.<slug>.caseStudy` içeriğinden kısaltıldı.
 * Yön onaylanınca messages/v2/project altına üç dilde taşınır.
 */
export interface ProjectSample {
  line: string;
  why: [string, string];
  whyText: string;
  madeHead: [string, string];
  made: ReadonlyArray<{ title: string; text: string; tags: string[] }>;
  result: string;
  resultNote: string;
  next: string;
  /** Ekran görüntüsünde kürenin ortasına gelen yatay nokta (0–1, varsayılan 0.5). */
  focus?: number;
  /** Sayfanın gerçek parçaları (public/v2/images/flow/<slug>/1..n.webp); yoksa sonuç bölümü cihazları gösterir. */
  flow?: number;
}

export const PROJECT_SAMPLES: Record<string, ProjectSample> = {
  'nexos-investment': {
    line: 'İlanlar, harita ve yatırımcı teklifleri tek sistemde.',
    why: ['Hazır tema yetmedi,', 'sistemi sıfırdan kurduk.'],
    whyText:
      'Nexos Investment, Kuzey Kıbrıs’ta çok sayıda proje ve ilan yönetiyor. Danışmanlar her teklif için elle sunum hazırlıyor, ilanları her dilde ayrı ayrı güncelliyordu. İhtiyaçları kendi iş akışlarına göre şekillenen tek bir sistemdi.',
    madeHead: ['Ekranın arkasında', 'çalışan sistem.'],
    made: [
      { title: 'İnteraktif harita', text: 'İlan ve projeler haritada gruplanır, yakınlaştıkça tek tek açılır.', tags: ['Google Maps', 'Leaflet'] },
      { title: 'Otomatik teklif', text: 'Seçilen ilan tek adımda PDF ya da PowerPoint teklife dönüşür.', tags: ['PDF', 'PowerPoint'] },
      { title: 'Beş dil', text: 'Türkçe, İngilizce, Rusça, Almanca ve Farsça içerik tek panelden yönetilir.', tags: ['TR · EN · RU', 'DE · FA'] },
      { title: 'Yönetim paneli', text: 'İlanlar, projeler ve kat planları sürükle bırak ile düzenlenir.', tags: ['TipTap', 'PostgreSQL'] },
      { title: 'Çevrimdışı kullanım', text: 'Site telefona uygulama gibi kurulur, bağlantı kesilince de açılır.', tags: ['PWA', 'Playwright'] },
    ],
    result: 'Elle hazırlanan sunumların yerini otomatik teklifler aldı. İlanlar bütün dillerde tek panelden güncelleniyor.',
    resultNote: 'Firma ilan verisini, haritayı ve yatırımcı tekliflerini kendi kontrolünde, tek sistemden yönetiyor.',
    next: 'velair-experience',
    flow: 6,
  },
  'velair-experience': {
    line: 'Kaydırdıkça uçan, tarayıcıda üretilen bir özel jet.',
    why: ['Hazır model yok,', 'uçağı kodla ürettik.'],
    whyText:
      'VELAIR kendi konsept çalışmamız; arkasında gerçek bir müşteri ya da uçak üreticisi yok. Hedefimiz satın alınmış model ya da video kullanmadan, bulut geçişini, açılan kabini ve uçuşu tek bir kaydırma akışında birleştirmekti.',
    madeHead: ['Tek kaydırma,', 'altı sahne.'],
    made: [
      { title: 'Kodla üretilen uçak', text: 'Uçak indirilen bir dosya değil; parçaları tarayıcıda üretilip birleştirilir.', tags: ['Three.js', 'Parametrik model'] },
      { title: 'Tek ilerleme değeri', text: 'Kamera, jet ve bulutlar aynı anda, kaydırma konumuna göre hareket eder.', tags: ['GSAP', 'ScrollTrigger'] },
      { title: 'Boşta durur', text: 'Sahne yalnız kaydırırken çizilir; beklerken cihazı yormaz.', tags: ['React Three Fiber'] },
      { title: 'Her cihazda okunur', text: '3B desteklenmediğinde aynı modelden üretilmiş görseller devreye girer.', tags: ['Mobil kadraj', 'Azaltılmış hareket'] },
    ],
    result: 'Altı bölümü kesintisiz gezdiren, canlıda yayınlanan bir 3B deneyim.',
    resultNote: 'Üç boyutlu anlatım ve hareket tasarımı için başvurduğumuz kendi referansımız.',
    next: 'nexos-investment',
    focus: 0.7,
  },
};
