import type { ReactNode } from 'react';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { WORKS } from '@/lib/data';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { WHATSAPP_URL } from '@/components/v2/contact';
import { hv2FontClassName } from './fonts';
import { LoadingScreen, Header, FrameBottom, Footer } from './chrome';
import { PreFooterSpacer } from './sections';
import { flattenRuntimeStrings } from './runtime-strings';
import ProjectCarousel from './project-carousel';
import { PROJECT_SAMPLES } from './project-sample';
import RuntimeHost from './runtime-host';
import './home-v2.css';
import './home-v2-site.css';
import './home-v2-sections.css';
import './project-v2.css';

const pad = (n: number) => String(n).padStart(2, '0');
const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1" />
  </svg>
);

function Label({ n, children }: { n: number; children: ReactNode }) {
  return (
    <p className="section-label">
      <span>{pad(n)}</span>
      {children}
    </p>
  );
}

/**
 * Proje sayfası, anasayfanın motoruyla (runtime). Kapaktaki küre projeyi içinde taşır ([data-orb-project]); kaydırınca aynı
 * üçgenlerle dağılıp açık yüzeyi açar. Sınıf adları ve data-* öznitelikleri runtime'ın seçicileridir.
 */
export default async function ProjectV2({ slug }: { slug: string }) {
  const locale = (await getLocale()) as Locale;
  const [messages, works, nav] = await Promise.all([getMessages(), getTranslations('works'), getTranslations('homeV2.header')]);
  const copy = PROJECT_SAMPLES[slug];
  const work = WORKS.find((w) => w.slug === slug)!;
  const rt = flattenRuntimeStrings(messages);
  rt['cookie.privacyHref'] = getPathname({ locale, href: '/privacy' });
  const home = getPathname({ locale, href: '/v2' });
  // Carousel: projeler tablosundaki işler, bu projeden sonraki sırayla başlar; yeni sayfası hazır olanlar örneğe gider.
  const listed = PROJECT_LIST_WORKS.filter((w) => w.previews?.desktop);
  const at = listed.findIndex((w) => w.slug === slug);
  const others = [...listed.slice(at + 1), ...listed.slice(0, Math.max(0, at))].map((w) => ({
    slug: w.slug,
    title: works(`${w.slug}.title`),
    meta: `${works(`${w.slug}.kind`)} · ${w.year}`,
    image: w.previews!.desktop!,
    href: Object.hasOwn(PROJECT_SAMPLES, w.slug) ? `${home}/${w.slug}` : getPathname({ locale, href: { pathname: '/projects/[slug]', params: { slug: w.slug } } }),
  }));
  const stack = works.raw(`${slug}.caseStudy.stack`) as string[];
  const flow = copy.flow ? Array.from({ length: copy.flow }, (_, i) => `/v2/images/flow/${slug}/${i + 1}.webp`).join('|') : undefined;
  const kind = works(`${slug}.kind`);

  return (
    <div className={`hv2 loading ${hv2FontClassName}`} data-barba="wrapper" data-barba-prevent="" suppressHydrationWarning>
      <a className="skip-link" href="#content">İçeriğe geç</a>
      <LoadingScreen />
      <div className="canvas-container" id="canvas-container">
        <canvas className="webgl"></canvas>
      </div>
      <div className="frame">
        <Header
          homeHref={home}
          nav={[
            [getPathname({ locale, href: '/projects' }), nav('projects')],
            [getPathname({ locale, href: '/services' }), nav('services')],
            [getPathname({ locale, href: '/about' }), nav('about')],
            [getPathname({ locale, href: '/blog' }), 'Blog'],
            ['#footer', nav('contact')],
          ]}
        />
        <FrameBottom />
      </div>
      <div className="page-wrapper">
        <main
          id="content"
          tabIndex={-1}
          data-barba="container"
          data-barba-namespace="project"
          data-rhythm="compact"
          data-scroll-loop=""
          className="barba-container barba-container--fade"
        >
          <section className="hero hero--statement project-hero" id="hero" data-orb="" data-orb-range="4.3" data-orb-start="2.6" data-orb-project={work.previews?.desktop} data-orb-focus={copy.focus} data-section-label="Proje">
            <div className="hero__content">
              <span className="hero__location">{`${kind} · ${work.year}`}</span>
              <h1 className="hero__title">{work.title}</h1>
            </div>
          </section>

          <section className="studio-description" id="studio-description" data-scroll-next="" data-scroll-position="middle" data-background-waves="off">
            <div className="studio-description__content">
              <p className="studio-description__text">{copy.line}</p>
            </div>
          </section>

          <section className="home-section home-about surface-white" data-surface-layer="silk" data-scroll-buffer="0.7" data-orb-reveal="" data-bend="0" id="about" data-scroll-next="">
            <div className="about__pin" data-bend-copy="" data-scroll-tail="0.6">
              <Label n={1}>Proje</Label>
              <h2 className="home-section__heading about__heading">
                <span className="about__line">{copy.why[0]}</span>{' '}
                <span className="about__line about__line--end">{copy.why[1]}</span>
              </h2>
              <div className="about__intro">
                <div className="home-section__copy about__copy" data-reveal="none">
                  <p>{copy.whyText}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="home-section project-morph" id="screens" data-morph-track="">
            <div className="project-morph__pin">
              <Label n={2}>Her ekran</Label>
              <h2 className="home-section__heading project-morph__heading">
                Tek site,<br /><span>her ekran.</span>
              </h2>
              <canvas className="project-morph__canvas" data-visual="showcase" data-morph="" data-cutout="" data-desktop={work.previews?.desktop} data-mobile={work.previews?.mobile} aria-hidden="true"></canvas>
              <p className="project-morph__width" aria-hidden="true">
                <span data-morph-px="">1440</span>px
              </p>
            </div>
          </section>

          <section className="home-section home-services" data-scroll-buffer="0.7" id="services">
            <Label n={3}>Neler yaptık</Label>
            <div className="services__head">
              <h2 className="home-section__heading">
                {copy.madeHead[0]}<br /><span>{copy.madeHead[1]}</span>
              </h2>
            </div>
            <div className="services">
              <aside className="services__aside" aria-hidden="true">
                <div className="services__counter">
                  <span className="services__digits">
                    {copy.made.map((_, i) => <span key={i}>{pad(i + 1)}</span>)}
                  </span>
                  <span className="services__total">/{pad(copy.made.length)}</span>
                </div>
                <div className="services__ticks">
                  {copy.made.map((_, i) => <span key={i}></span>)}
                </div>
              </aside>
              <ol className="services__list">
                {copy.made.map((row, i) => (
                  <li key={row.title} className="service" data-reveal="row">
                    <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
                    <h3 className="service__title">{row.title}</h3>
                    <div className="service__body">
                      <p className="service__text">{row.text}</p>
                      <ul className="service__tags">
                        {row.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="tech-stack" data-reveal="fade">
              <span>Teknoloji</span>{` ${stack.join(' · ')}`}
            </p>
          </section>

          <section className="home-section studio-overview surface-white" data-surface-shader="silk" data-nav-compact="" id="result">
            <figure className={`studio-media${flow ? ' project-flow' : ''}`} data-bend="0.035" aria-hidden="true">
              <canvas className="studio-media__visual" data-visual="showcase" data-flow={flow} data-desktop={work.previews?.desktop} data-mobile={work.previews?.mobile} data-layout="banner" aria-hidden="true"></canvas>
            </figure>
            <div className="home-section__split studio-split">
              <Label n={4}>Sonuç</Label>
              <div className="studio-split__copy home-section__copy">
                <p>{copy.result}</p>
                <p>{copy.resultNote}</p>
              </div>
            </div>
          </section>

          <section className="home-section project-more" id="next" data-nav-compact="">
            <Label n={5}>Diğer projeler</Label>
            <ProjectCarousel items={others} allHref={getPathname({ locale, href: '/projects' })} />
            <div className="project-more__contact" data-reveal="fade">
              <p>Benzer bir iş mi düşünüyorsunuz?</p>
              <a href={WHATSAPP_URL} className="text-link" target="_blank" rel="noopener">WhatsApp’tan&nbsp;yazın {ARROW}</a>
            </div>
          </section>

          <PreFooterSpacer />
          <Footer />
        </main>
      </div>
      <RuntimeHost strings={rt} />
    </div>
  );
}
