import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { hv2FontClassName } from './fonts';
import { LoadingScreen, Header, FrameBottom, Footer } from './chrome';
import { Hero, StudioDescription, About, Services, Products, Industries, River, Person, PreFooterSpacer } from './sections';
import { flattenRuntimeStrings } from './runtime-strings';
import RuntimeHost from './runtime-host';
import './home-v2.css';
import './home-v2-site.css';
import './home-v2-sections.css';

/**
 * Anasayfa (app/[locale]/page.tsx; geliştirmede /v2 de aynısını gösterir): taslağın ana sayfası, sitenin verisi ve 3 dille.
 * `.hv2` kökü taslağın <html>/<body> rolünü üstlenir (CSS ve runtime durum sınıfları burada); `data-barba-prevent`
 * runtime'ın bağlantı yakalamasını kapatır, sayfa dışı bağlantıları Next yönetir.
 */
export default async function HomeV2() {
  const locale = (await getLocale()) as Locale;
  const [messages, t] = await Promise.all([getMessages(), getTranslations('homeV2')]);
  const rt = flattenRuntimeStrings(messages);
  rt['cookie.privacyHref'] = getPathname({ locale, href: '/privacy' });
  const homeHref = getPathname({ locale, href: '/' });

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
          <River />
          <Person />
          <PreFooterSpacer />
          <Footer />
        </main>
      </div>
      <RuntimeHost strings={rt} />
    </div>
  );
}
