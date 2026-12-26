import type { MetadataRoute } from 'next';
import { locales, defaultLocale } from '@/i18n/config';
import { absoluteUrl, type Href } from '@/lib/seo';
import { getAllProjectSlugs, getAllServiceSlugs } from '@/lib/data';
import { getAllSectorSlugs } from '@/lib/sectors';
import { getAllLocationSlugs } from '@/lib/locations';
import { getAllSolutionSlugs } from '@/lib/solutions';
import {
  getAllPosts,
  getAllTags,
  getPageCount,
  getPostsByTag,
  slugifyTag,
  type PostMeta,
} from '@/lib/blog';
import { blogPageHref, blogTagPageHref } from '@/lib/blog-links';
import { LEGAL, LEGAL_READY } from '@/lib/legal';
import { PRICING_UPDATED } from '@/lib/pricing';
import type { Locale } from '@/lib/site';

type Entry = MetadataRoute.Sitemap[number];

/**
 * lastmod yalnizca gercek bir degisiklik tarihi bilinen sayfalara yazilir.
 * Eskiden her sayfa build ani ("bugun") aliyordu; Google tutarsiz lastmod'u
 * tamamen yok saydigi icin blog yazilarinin dogru tarihleri de degersizlesiyordu.
 * Tarihi bilinmeyen sayfada alan bos birakilir — yanlis tarih yazmaktan iyidir.
 */
type LastModified = Date | ((locale: Locale) => Date | undefined);

/** Anasayfa metninin ya da bölümlerinin son değiştiği gün; içerik değişince elle güncellenir. */
const HOME_UPDATED = new Date('2026-12-25');

/** Bir yazinin son degistigi gun: varsa `updated`, yoksa `date`. */
function postModified(post: PostMeta): Date {
  return new Date(post.updated ?? post.date);
}

/** Yazi listesindeki en yeni degisiklik — liste sayfalarinin icerigi buna bagli. */
function newestModified(posts: PostMeta[]): Date | undefined {
  let newest: Date | undefined;
  for (const post of posts) {
    const d = postModified(post);
    if (!newest || d > newest) newest = d;
  }
  return newest;
}

/**
 * Bir rotayi her dil icin ayri sitemap girdisine cevirir.
 * Google her dil surumunun kendi <url> girdisi olmasini, her birinin de
 * tum alternatifleri listelemesini bekler.
 */
function entries(
  href: Href,
  opts: { changeFrequency?: Entry['changeFrequency']; priority?: number; lastModified?: LastModified } = {}
): Entry[] {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = absoluteUrl(locale, href);
  }
  languages['x-default'] = absoluteUrl(defaultLocale, href);

  return locales.map((locale) => {
    const lastModified =
      typeof opts.lastModified === 'function' ? opts.lastModified(locale) : opts.lastModified;
    return {
      url: absoluteUrl(locale, href),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: opts.changeFrequency ?? 'monthly',
      priority: opts.priority ?? 0.5,
      alternates: { languages },
    };
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Blog listesi ve sayfalari her yeni yaziyla degisir: dil basina en yeni yazinin tarihi.
  const blogUpdated = (locale: Locale) => newestModified(getAllPosts(locale));
  const legalUpdated = new Date(LEGAL.updated);

  const all: Entry[] = [
    ...entries('/', { changeFrequency: 'weekly', priority: 1, lastModified: HOME_UPDATED }),
    ...entries('/projects', { changeFrequency: 'weekly', priority: 0.9 }),
    ...entries('/services', { changeFrequency: 'monthly', priority: 0.9 }),
    ...entries('/concepts', { changeFrequency: 'monthly', priority: 0.6 }),
    ...entries('/site-check', { changeFrequency: 'monthly', priority: 0.7 }),
    ...entries('/blog', { changeFrequency: 'weekly', priority: 0.8, lastModified: blogUpdated }),
    ...entries('/faq', { changeFrequency: 'monthly', priority: 0.8 }),
    ...entries('/pricing', {
      changeFrequency: 'monthly',
      priority: 0.8,
      lastModified: new Date(PRICING_UPDATED),
    }),
    ...entries('/process', { changeFrequency: 'monthly', priority: 0.6 }),
    ...entries('/sectors', { changeFrequency: 'monthly', priority: 0.7 }),
    ...entries('/solutions', { changeFrequency: 'monthly', priority: 0.7 }),
    ...entries('/locations', { changeFrequency: 'monthly', priority: 0.6 }),
    ...entries('/about', { changeFrequency: 'yearly', priority: 0.6 }),
    ...entries('/contact', { changeFrequency: 'yearly', priority: 0.7 }),
    // Hukuki sayfalar yalnizca veri sorumlusu bilgisi tamamsa yayinda.
    ...(LEGAL_READY
      ? [
          ...entries('/privacy', { changeFrequency: 'yearly', priority: 0.3, lastModified: legalUpdated }),
          ...entries('/cookies', { changeFrequency: 'yearly', priority: 0.3, lastModified: legalUpdated }),
          ...entries('/terms', { changeFrequency: 'yearly', priority: 0.3, lastModified: legalUpdated }),
        ]
      : []),
  ];

  for (const slug of getAllProjectSlugs()) {
    all.push(
      ...entries({ pathname: '/projects/[slug]', params: { slug } }, { priority: 0.7 })
    );
  }

  for (const slug of getAllSectorSlugs()) {
    all.push(
      ...entries({ pathname: '/sectors/[slug]', params: { slug } }, { priority: 0.7 })
    );
  }

  for (const slug of getAllSolutionSlugs()) {
    all.push(
      ...entries({ pathname: '/solutions/[slug]', params: { slug } }, { priority: 0.7 })
    );
  }

  for (const slug of getAllLocationSlugs()) {
    all.push(
      ...entries({ pathname: '/locations/[slug]', params: { slug } }, { priority: 0.6 })
    );
  }

  for (const slug of getAllServiceSlugs()) {
    all.push(
      ...entries({ pathname: '/services/[slug]', params: { slug } }, { priority: 0.8 })
    );
  }

  // Sayfalanmis blog listesi (2. sayfadan itibaren; 1. sayfa /blog girdisidir).
  // Yazi sayisi dile gore degisebilir: sayfa her dilde varsa hreflang'li ortak girdi,
  // degilse yalnizca o dilin tekil girdisi uretilir — hreflang kirik hedef gostermesin.
  const blogPages = new Map(locales.map((locale) => [locale, getPageCount(getAllPosts(locale).length)]));
  const maxBlogPages = Math.max(...blogPages.values());
  for (let page = 2; page <= maxBlogPages; page++) {
    const href = blogPageHref(page);
    const present = locales.filter((locale) => (blogPages.get(locale) ?? 1) >= page);
    if (present.length === locales.length) {
      all.push(...entries(href, { changeFrequency: 'weekly', priority: 0.5, lastModified: blogUpdated }));
    } else {
      for (const locale of present) {
        const lastModified = blogUpdated(locale);
        all.push({
          url: absoluteUrl(locale, href),
          ...(lastModified ? { lastModified } : {}),
          changeFrequency: 'weekly',
          priority: 0.5,
        });
      }
    }
  }

  // Blog yazilari dil basina bagimsiz — her dilde ayni yazi olmayabilir,
  // bu yuzden alternates yerine dil basina tekil girdi uretiliyor.
  for (const locale of locales) {
    for (const post of getAllPosts(locale)) {
      all.push({
        url: absoluteUrl(locale, { pathname: '/blog/[slug]', params: { slug: post.slug } }),
        lastModified: postModified(post),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }

    // Etiketler dile ozgu (hreflang yok) — sayfalanmis surumleri de dil basina tekil girdi.
    for (const { tag } of getAllTags(locale)) {
      const tagSlug = slugifyTag(tag);
      const tagPosts = getPostsByTag(locale, tagSlug);
      const tagUpdated = newestModified(tagPosts);
      const pages = getPageCount(tagPosts.length);
      for (let page = 1; page <= pages; page++) {
        all.push({
          url: absoluteUrl(locale, blogTagPageHref(tagSlug, page)),
          ...(tagUpdated ? { lastModified: tagUpdated } : {}),
          changeFrequency: 'weekly',
          priority: page === 1 ? 0.4 : 0.3,
        });
      }
    }
  }

  return all;
}
