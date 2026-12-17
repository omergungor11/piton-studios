import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { hv2FontClassName } from './fonts';
import { LoadingScreen, Header, FrameBottom, Footer } from './chrome';
import { Hero, StudioDescription, About, Services, Products, Industries, Founder, PreFooterSpacer } from './sections';
import RuntimeHost from './runtime-host';
import './home-v2.css';
import './home-v2-site.css';

/** messages.homeV2.rt ({ player: { prev } }) -> { 'player.prev': ... }: runtime/core/strings.ts düz anahtar okur. */
function flatten(node: unknown, prefix = '', out: Record<string, string> = {}): Record<string, string> {
  if (typeof node === 'string') out[prefix] = node;
  else if (node && typeof node === 'object')
    for (const [key, value] of Object.entries(node)) flatten(value, prefix ? `${prefix}.${key}` : key, out);
  return out;
}

/**
 * /v2 prototipi (yalnızca geliştirmede, bkz. app/[locale]/v2/page.tsx): taslağın ana sayfası, sitenin verisi ve 3 dille.
 * `.hv2` kökü taslağın <html>/<body> rolünü üstlenir (CSS ve runtime durum sınıfları burada); `data-barba-prevent`
 * runtime'ın bağlantı yakalamasını kapatır, sayfa dışı bağlantıları Next yönetir.
 */
export default async function HomeV2() {
  const locale = (await getLocale()) as Locale;
  const [messages, t] = await Promise.all([getMessages(), getTranslations('homeV2')]);
  const rt = flatten((messages.homeV2 as { rt?: unknown } | undefined)?.rt);
  rt['cookie.privacyHref'] = getPathname({ locale, href: '/privacy' });
  const homeHref = getPathname({ locale, href: '/v2' });

  return (
    <div className={`hv2 loading ${hv2FontClassName}`} data-barba="wrapper" data-barba-prevent="" suppressHydrationWarning>
      <a className="skip-link" href="#content">
        {t('skip')}
      </a>
      <LoadingScreen />
      <div className="canvas-container" id="canvas-container">
        <canvas className="webgl"></canvas>
      </div>
      <div className="frame">
        <Header homeHref={homeHref} />
        <FrameBottom />
      </div>
      <div className="page-wrapper">
        <main
          id="content"
          tabIndex={-1}
          data-barba="container"
          data-barba-namespace="home"
          data-rhythm="compact"
          data-scroll-loop=""
          className="barba-container barba-container--fade"
        >
          <Hero />
          <StudioDescription />
          <About />
          <Services />
          <Products />
          <Industries />
          <Founder />
          <PreFooterSpacer />
          <Footer />
        </main>
      </div>
      <RuntimeHost strings={rt} />
    </div>
  );
}
