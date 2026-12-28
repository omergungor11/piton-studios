import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { SLUGS, localizeSlug, type SlugKind } from "./src/lib/slugs";

const withNextIntl = createNextIntlPlugin();

type Redirect = { source: string; destination: string; permanent: boolean };
const LOCALES = ["tr", "en", "ru"] as const;

/**
 * Kaldirilan hizmetler -> anlamca en yakin kalan hizmet (kanonik kimlik).
 *
 * Bu sayfalar canlida yayindaydi ve sitemap'te yer aliyordu, yani indekslenmis
 * olabilirler. Kaldirinca 404 vermek hem birikmis SEO degerini atar hem de
 * disaridan verilmis linkleri kirar. Kalici yonlendirme ikisini de onler.
 */
const REMOVED_SERVICES: Record<string, string> = {
  "ai-training": "how-to-do",
  "ai-chatbot": "ai-integration",
  "prompt-engineering": "ai-integration",
  // 2026-09-15: Agentic AI kaldirildi — ajan/arac kullanan AI isleri AI Entegrasyonu altinda.
  "agentic-ai": "ai-integration",
};

/**
 * Slug turu -> dil basina yol segmenti. `old`: 2026-09-15 oncesi (ru ingilizce segment, slug = kimlik).
 * `now`: src/i18n/routing.ts ile ayni.
 */
const SEGMENTS: Record<SlugKind, { old: Record<string, string>; now: Record<string, string> }> = {
  services: { old: { tr: "hizmetler", en: "services", ru: "services" }, now: { tr: "hizmetler", en: "services", ru: "uslugi" } },
  sectors: { old: { tr: "sektorler", en: "sectors", ru: "sectors" }, now: { tr: "sektorler", en: "sectors", ru: "otrasli" } },
  solutions: { old: { tr: "cozumler", en: "solutions", ru: "solutions" }, now: { tr: "cozumler", en: "solutions", ru: "resheniya" } },
  locations: { old: { tr: "web-tasarim", en: "web-design", ru: "web-design" }, now: { tr: "web-tasarim", en: "web-design", ru: "veb-dizayn" } },
};

/** ru'da ingilizce kalan statik segmentler -> Latin harf cevirisi (routing.ts ile ayni). */
const RU_SEGMENTS: Record<string, string> = {
  projects: "proekty",
  "projects-v2": "proekty-v2",
  services: "uslugi",
  pricing: "tseny",
  sectors: "otrasli",
  locations: "regiony",
  "web-design": "veb-dizayn",
  solutions: "resheniya",
  faq: "voprosy",
  about: "o-nas",
  contact: "kontakty",
  privacy: "konfidentsialnost",
  cookies: "cookie-fayly",
  terms: "usloviya-ispolzovaniya",
};

/**
 * Kaldirilan cozumler (2026-09-15, SEO agirligi azaltildi) -> ilgili sektor hub'i (kanonik kimlik).
 */
const REMOVED_SOLUTIONS: Record<string, string> = {
  "real-estate-seo": "real-estate",
  "ecommerce-seo": "e-commerce",
  "clinic-seo": "health",
};

/**
 * Search Console'da 404 olarak gorunen, baska dilin slug'iyla ya da dil oneki olmadan
 * bulunmus adresler -> o icerigin dogru yerel adresi (2026-12-22 dizin raporu).
 * Hizmet/sektor/cozum/bolge slug'lari crossLocaleSlugRedirects() ile genel olarak yakalanir;
 * burada yalniz blog ve onek eksik adresler var. Karsiligi olmayanlar (kaldirilan projeler,
 * ru'da olmayan etiketler) bilerek 404 kalir.
 */
const LEGACY_404_REDIRECTS: [string, string][] = [
  ["/en/blog/b2b-lending-sbor-zayavok", "/en/blog/b2b-landing-page-lead-generation"],
  ["/en/blog/redizayn-sayta-seo-migratsiya", "/en/blog/website-redesign-seo-migration"],
  ["/blog/vliyanie-ii-na-veb-dizayn-i-razrabotku", "/ru/blog/vliyanie-ii-na-veb-dizayn-i-razrabotku"],
  ["/blog/erp-ili-excel-dlya-malogo-biznesa", "/ru/blog/erp-ili-excel-dlya-malogo-biznesa"],
  ["/blog/shopify-ili-sobstvennyy-internet-magazin", "/ru/blog/shopify-ili-sobstvennyy-internet-magazin"],
  ["/cozumler/sayt-otelya-s-bronirovaniem", "/ru/resheniya/sayt-otelya-s-bronirovaniem"],
  ["/sektorler/nedvizhimost", "/ru/otrasli/nedvizhimost"],
  ["/ru/blog/tag/automation", "/ru/blog/teg/avtomatizatsiya"],
  ["/ru/blog/teg/automation", "/ru/blog/teg/avtomatizatsiya"],
  ["/en/blog/tag/kontent", "/en/blog/tag/content"],
  ["/blog/etiket/digital-marketing", "/en/blog/tag/digital-marketing"],
  ["/blog/etiket/podderzhka", "/ru/blog/teg/podderzhka"],
];

const redirect = (source: string, destination: string): Redirect => ({ source, destination, permanent: true });

/**
 * Hizmet, sektor, cozum ve bolge sayfalarinda baska dilin slug'i (ornegin /en/sectors/e-ticaret)
 * -> o dilin dogru adresi, tek adimda ve kalici. Esleme yalniz src/lib/slugs.ts'ten gelir.
 * Kaynak o dilin gecerli bir slug'iysa kural yazilmaz (gecerli adrese dokunulmaz); haritada
 * olmayan slug icin kural yoktur, 404 kalir. Eski (2026-09-15 oncesi) ru segmenti altindaki
 * yanlis dil slug'i da ara adim olmadan dogrudan hedefe gider.
 */
function crossLocaleSlugRedirects(): Redirect[] {
  const out: Redirect[] = [];
  for (const kind of Object.keys(SEGMENTS) as SlugKind[]) {
    const { old, now } = SEGMENTS[kind];
    for (const locale of LOCALES) {
      const valid = new Set(Object.values(SLUGS[kind]).map((bySlug) => bySlug[locale]));
      const segments = new Set([now[locale], old[locale]]);
      for (const byLocale of Object.values(SLUGS[kind])) {
        const destination = `/${locale}/${now[locale]}/${byLocale[locale]}`;
        for (const other of LOCALES) {
          const foreign = byLocale[other];
          if (other === locale || valid.has(foreign)) continue;
          for (const segment of segments) out.push(redirect(`/${locale}/${segment}/${foreign}`, destination));
        }
      }
    }
  }
  return out;
}

/** Ayni kaynak icin yalniz ilk kural kalir (Next de ilk eslesmeyi uygular). */
function uniqueBySource(list: Redirect[]): Redirect[] {
  const seen = new Set<string>();
  return list.filter((r) => {
    if (seen.has(r.source)) return false;
    seen.add(r.source);
    return true;
  });
}

/** Kaldirilan cozumler: eski ve yeni cozum segmenti altindaki kimlik -> sektor hub'inin yerel adresi. */
function removedSolutionRedirects(): Redirect[] {
  return Object.entries(REMOVED_SOLUTIONS).flatMap(([from, sector]) =>
    LOCALES.flatMap((locale) => {
      const { old, now } = SEGMENTS.solutions;
      const destination = `/${locale}/${SEGMENTS.sectors.now[locale]}/${localizeSlug("sectors", sector, locale)}`;
      const sources = new Set([`/${locale}/${old[locale]}/${from}`, `/${locale}/${now[locale]}/${from}`]);
      return [...sources].map((source) => redirect(source, destination));
    })
  );
}

/** Kaldirilan hizmetler: eski ve yeni segment altindaki eski kimlik -> hedef hizmetin yerel adresi. */
function removedServiceRedirects(): Redirect[] {
  return Object.entries(REMOVED_SERVICES).flatMap(([from, to]) =>
    LOCALES.flatMap((locale) => {
      const { old, now } = SEGMENTS.services;
      const destination = `/${locale}/${now[locale]}/${localizeSlug("services", to, locale)}`;
      const sources = new Set([`/${locale}/${old[locale]}/${from}`, `/${locale}/${now[locale]}/${from}`]);
      return [...sources].map((source) => redirect(source, destination));
    })
  );
}

/** Eski adres (eski segment + kimlik) -> yeni adres (yeni segment + yerel slug). Degismeyenler atlanir. */
function slugRedirects(): Redirect[] {
  const out: Redirect[] = [];
  for (const kind of Object.keys(SEGMENTS) as SlugKind[]) {
    const { old, now } = SEGMENTS[kind];
    for (const id of Object.keys(SLUGS[kind])) {
      for (const locale of LOCALES) {
        const source = `/${locale}/${old[locale]}/${id}`;
        const destination = `/${locale}/${now[locale]}/${localizeSlug(kind, id, locale)}`;
        if (source !== destination) out.push(redirect(source, destination));
      }
    }
  }
  return out;
}

/** Kalan eski ru segmentleri (slug eslemesi olmayan sayfalar, liste sayfalari). En sona konur. */
function ruSegmentRedirects(): Redirect[] {
  return [
    redirect("/ru/blog/tag/:tag", "/ru/blog/teg/:tag"),
    ...Object.entries(RU_SEGMENTS).flatMap(([from, to]) => [
      redirect(`/ru/${from}`, `/ru/${to}`),
      redirect(`/ru/${from}/:path*`, `/ru/${to}/:path*`),
    ]),
  ];
}

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    // Hero logosu 60; diger gorseller mevcut varsayilan kaliteyi korur.
    qualities: [60, 75],
    // Optimize edilmis gorseller deploy basina ayri URL alir (dpl), uzun TTL guvenli.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // public/ varsayilani max-age=0: tarayici her ziyarette her gorseli yeniden sorar.
    // Dosya adlari hash'siz; ayni adla degisen gorsel en gec bir gunde yenilenir.
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
      {
        // Motorun 3B modelleri, yansıma haritası ve görselleri.
        source: "/v2/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ];
  },
  async redirects() {
    // Sira onemli: ilk eslesen kural uygulanir — ozelden genele.
    return uniqueBySource([
      // Kok adres Turkce anasayfaya kalici gider. Gecici (307) yonlendirmede Google "/" adresini
      // standart seciyordu; HTML'de canonical ve x-default zaten /tr.
      redirect("/", "/tr"),
      ...removedServiceRedirects(),
      ...removedSolutionRedirects(),
      ...slugRedirects(),
      ...LEGACY_404_REDIRECTS.map(([source, destination]) => redirect(source, destination)),
      ...crossLocaleSlugRedirects(),
      ...ruSegmentRedirects(),
    ]);
  },
};

export default withNextIntl(nextConfig);
