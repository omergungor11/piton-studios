import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

// site-v2 sayfa metinleri paket basina ayri dosyada: src/messages/v2/<paket>/<dil>.json, namespace `v2Project`, `v2Services`...
const V2_PACKAGES = ['project', 'projects', 'services', 'about', 'blog', 'pages', 'inner', 'innerService', 'innerWork', 'innerBlog', 'innerPages', 'innerLanding', 'innerLegal', 'innerConcepts', 'innerSiteCheck'] as const;

async function loadMessages(locale: string) {
  const [base, ...packs] = await Promise.all([
    import(`../messages/${locale}.json`),
    ...V2_PACKAGES.map((name) => import(`../messages/v2/${name}/${locale}.json`)),
  ]);
  const extra = V2_PACKAGES.map((name, i) => [`v2${name[0].toUpperCase()}${name.slice(1)}`, packs[i].default]);
  return { ...base.default, ...Object.fromEntries(extra) };
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as typeof routing.locales[number])) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: await loadMessages(locale),
  };
});
