import { PHONE_HREF } from '@/components/v2/contact';
import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { SITE, SITE_URL, OG_LOCALE, locales, defaultLocale, type Locale } from '@/lib/site';

type Pathnames = typeof routing.pathnames;
type PathnameKey = keyof Pathnames;

/** getPathname'in kabul ettigi href sekli — parametreli rotalar icin obje formu. */
export type Href =
  | PathnameKey
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | { pathname: PathnameKey; params?: Record<string, any> };

export function absoluteUrl(locale: Locale, href: Href): string {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const path = getPathname({ href: href as any, locale });
  return `${SITE_URL}${path}`;
}

/**
 * hreflang + canonical uretir. Her sayfanin generateMetadata'sinda kullanilmali —
 * cok dilli SEO'nun en kritik ve su ana kadar eksik olan parcasi.
 */
export function buildAlternates(locale: Locale, href: Href): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = absoluteUrl(l, href);
  }
  languages['x-default'] = absoluteUrl(defaultLocale, href);

  return {
    canonical: absoluteUrl(locale, href),
    languages,
  };
}

type PageMetaInput = {
  locale: Locale;
  href: Href;
  title: string;
  description: string;
  /** Sayfaya ozel OG gorseli; verilmezse route'un opengraph-image.tsx'i devreye girer. */
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noIndex?: boolean;
  /** Diger dillerde karsiligi olmayan sayfalar (blog etiketleri): hreflang yerine yalnizca canonical. */
  selfOnlyAlternates?: boolean;
  /**
   * Rotanin kendi opengraph-image dosyasi var (proje, hizmet, blog, SSS). Config'teki gorsel dosya
   * tabanli gorseli ezdigi icin bu rotalarda varsayilan gorsel yazilmaz.
   */
  ownOgImage?: boolean;
};

const BRAND_SUFFIX = ` — ${SITE.name}`;
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

/** Metni kelime sinirindan keser; arama sonucunda yarim kelimeyle bitmesin. */
export function clampText(text: string, max = MAX_DESCRIPTION): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:·—-]+$/, '')}…`;
}

/** Tum sayfalarda ortak metadata iskeleti — baslik, aciklama, hreflang, OG, Twitter. */
export function buildPageMetadata({
  locale,
  href,
  title,
  description,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  tags,
  noIndex,
  selfOnlyAlternates,
  ownOgImage,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(locale, href);
  // Marka eki yalnizca baslik 60 karakteri asmayacaksa: uzun basliklarda Google'in kestigi kisim
  // sayfanin konusu degil marka olsun.
  const fullTitle =
    title.includes(SITE.name) || title.length + BRAND_SUFFIX.length > MAX_TITLE
      ? title
      : `${title}${BRAND_SUFFIX}`;

  const metaDescription = clampText(description);
  // [locale]/opengraph-image alt rotalara miras gecmiyor (sayfanin openGraph nesnesi ustunu ezer);
  // bu yuzden acikca verilir. Config gorseli dosya tabanli gorseli de ezdigi icin kendi
  // opengraph-image dosyasi olan rotalar `ownOgImage` ile varsayilani atlar.
  const ogImage = image ?? (ownOgImage ? undefined : `${SITE_URL}/${locale}/opengraph-image`);

  return {
    metadataBase: new URL(SITE_URL),
    title: fullTitle,
    description: metaDescription,
    alternates: selfOnlyAlternates ? { canonical: url } : buildAlternates(locale, href),
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url,
      title: fullTitle,
      description: metaDescription,
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: title }] } : {}),
      ...(type === 'article'
        ? { publishedTime, modifiedTime, tags, authors: [SITE.name] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: metaDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

// ============================================================
// JSON-LD yapilandirilmis veri
// ============================================================

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsonLdObject = Record<string, any>;

export function organizationJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.name,
    alternateName: SITE.formerName,
    url: SITE_URL,
    logo: SITE.logo,
    email: SITE.email,
    // GEO: yapay zeka yanitlari "kim, nerede, kime, ne" sorularini bu dugumden okur.
    // Her alan sitede zaten yazan bilgiyle ayni olmali (SSS where-are-you-located,
    // north-cyprus; bolge sayfalari). Adres il/ilce duzeyinde: ofis iddiasi yok.
    description:
      'Independent digital studio founded in 2021 and based in Eskişehir, Turkey. Builds websites, e-commerce stores, custom web applications and automation for businesses in North Cyprus (TRNC) and Turkey. Works remotely, with in-person meetings available in Turkey and North Cyprus.',
    foundingDate: '2021',
    // Anasayfadaki "Muhatabiniz" bolumuyle ayni bilgi: teklif, tasarim ve kod ayni kiside.
    founder: {
      '@type': 'Person',
      name: SITE.founder,
      jobTitle: 'Founder, designer and developer',
      worksFor: { '@id': `${SITE_URL}/#organization` },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Eskişehir',
      addressCountry: 'TR',
    },
    areaServed: [
      { '@type': 'Country', name: 'Türkiye' },
      { '@type': 'Place', name: 'Northern Cyprus (TRNC)' },
    ],
    knowsAbout: [
      'Web design',
      'Web development',
      'E-commerce',
      'Custom software',
      'ERP',
      'Process automation',
      'AI integration',
      'SEO',
      'Generative engine optimization',
      'Next.js',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: PHONE_HREF.replace('tel:', ''),
      email: SITE.email,
      availableLanguage: ['tr', 'en', 'ru'],
    },
    sameAs: [...SITE.social],
  };
}

export function websiteJsonLd(locale: Locale): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    alternateName: SITE.formerName,
    inLanguage: locale,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Liste/kurumsal sayfa grafi: Organization + WebPage (CollectionPage, AboutPage, ContactPage)
 * + BreadcrumbList; `items` verilirse sayfanin ana varligi ItemList olur.
 */
export function listingPageJsonLd(input: {
  url: string;
  name: string;
  description: string;
  locale: Locale;
  crumbs: { name: string; url: string }[];
  items?: { name: string; url: string }[];
  type?: 'CollectionPage' | 'AboutPage' | 'ContactPage';
}): JsonLdObject[] {
  const { url, items } = input;
  return [
    organizationJsonLd(),
    {
      ...webPageJsonLd({
        url,
        name: input.name,
        description: input.description,
        locale: input.locale,
        breadcrumbUrl: `${url}#breadcrumb`,
      }),
      '@type': input.type ?? 'CollectionPage',
      ...(items?.length
        ? {
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: items.length,
              itemListElement: items.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: item.name,
                url: item.url,
              })),
            },
          }
        : {}),
    },
    { ...breadcrumbJsonLd(input.crumbs), '@id': `${url}#breadcrumb` },
  ];
}

export function creativeWorkJsonLd(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  year?: string;
  keywords?: string[];
  client?: string;
  collaborator?: string;
  outcome?: string;
  locale?: Locale;
  /** Isin yapildigi bolge (ornegin Kuzey Kibris); sehir yazilmaz. */
  region?: string;
}): JsonLdObject {
  // Konsept projelerde musteri yok (client = Piton): sourceOrganization yazilmaz, tur "concept" olur.
  const isConcept = input.client === SITE.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.locale ? { inLanguage: input.locale } : {}),
    ...(input.image ? { image: input.image } : {}),
    ...(input.year ? { dateCreated: input.year } : {}),
    ...(input.keywords?.length ? { keywords: input.keywords.join(', ') } : {}),
    ...(input.client && !isConcept ? { sourceOrganization: { '@type': 'Organization', name: input.client } } : {}),
    ...(isConcept ? { genre: 'Concept project' } : {}),
    ...(input.outcome ? { abstract: input.outcome } : {}),
    ...(input.region ? { spatialCoverage: { '@type': 'Place', name: input.region } } : {}),
    creator: { '@id': `${SITE_URL}/#organization` },
    ...(input.collaborator ? { contributor: { '@type': 'Organization', name: input.collaborator } } : {}),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  url: string;
  category?: string;
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.category ? { serviceType: input.category } : {}),
    provider: { '@id': `${SITE_URL}/#organization` },
  };
}

/**
 * Sayfanin kendisini tanimlayan WebPage dugumu.
 *
 * `@id` sayesinde ayni sayfadaki diger dugumler (FAQPage, BreadcrumbList)
 * bu dugume baglanabilir; `speakable` sesli asistanlara hangi bolumun
 * okunabilecegini soyler — GEO gorunurlugu icin isaret degeri var.
 */
export function webPageJsonLd(input: {
  url: string;
  name: string;
  description: string;
  locale: Locale;
  dateModified?: string;
  breadcrumbUrl?: string;
  speakableSelectors?: string[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${input.url}#webpage`,
    url: input.url,
    name: input.name,
    description: input.description,
    inLanguage: input.locale,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    ...(input.breadcrumbUrl ? { breadcrumb: { '@id': input.breadcrumbUrl } } : {}),
    ...(input.speakableSelectors?.length
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: input.speakableSelectors,
          },
        }
      : {}),
  };
}

/**
 * FAQPage dugumu. `opts` opsiyoneldir — mevcut hizmet sayfasi cagrilari
 * tek parametreyle calismaya devam eder.
 */
export function faqJsonLd(
  faq: { q: string; a: string }[],
  opts: { id?: string; inLanguage?: Locale } = {}
): JsonLdObject | null {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(opts.id ? { '@id': opts.id } : {}),
    ...(opts.inLanguage ? { inLanguage: opts.inLanguage } : {}),
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function blogPostingJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  author: string;
  tags?: string[];
  locale: Locale;
  readingMinutes?: number;
  sources?: { title: string; url: string }[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${input.url}#article`,
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: input.locale,
    ...(input.image ? { image: input.image } : {}),
    ...(input.tags?.length ? { keywords: input.tags.join(', ') } : {}),
    author: input.author === SITE.name
      ? { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: input.author, url: SITE_URL }
      : { '@type': 'Person', name: input.author },
    ...(input.readingMinutes ? { timeRequired: `PT${input.readingMinutes}M` } : {}),
    ...(input.sources?.length ? {
      citation: input.sources.map((source) => ({ '@type': 'CreativeWork', name: source.title, url: source.url })),
    } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
