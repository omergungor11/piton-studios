import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { pickMessages } from '@/lib/pick-messages';
import { WORKS, SERVICES } from '@/lib/data';
import PricingArt from '@/components/pricing-art';
import PageShell from '@/components/page-shell';
import Surface from '@/components/v2/surface';
import StatementHero from '@/components/v2/statement-hero';
import SplitHeading, { muted } from '@/components/v2/split-heading';
import CounterList, { type CounterItem } from '@/components/v2/counter-list';
import CardStack from '@/components/v2/card-stack';
import ProjectPanel from '@/components/v2/project-panel';
import ProjectThumb from '@/components/v2/project-thumb';
import Lens from '@/components/v2/lens';
import DeviceMorph from '@/components/v2/device-morph';
import LayerStack from '@/components/v2/layer-stack';
import ClosingBlock from '@/components/v2/closing-block';
import { workKind } from '@/components/v2/work-kind';
import styles from './v2-kit.module.css';

/** Yalnız geliştirmede: prod'da 404, noindex; nav ve sitemap'te yok. Kılavuz: piton-plans/site-v2/kit.md */
const IS_DEV = process.env.NODE_ENV === 'development';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'site-v2 kit · Yerel prototip — Piton', robots: { index: false, follow: false } };
}

const HOME_SERVICES = ['ai-integration', 'web-design', 'web-app', 'mobile-app', 'ecommerce'] as const;
const STACK = ['nexos-investment', 'ambalaj-cini', 'velair-experience', 'odeme-takip-botu'] as const;

/** Vitrin başlıkları geliştirici içindir (parça adları), çevrilmez. */
function PartLabel({ name, note }: { name: string; note: string }) {
  return (
    <p className={styles.part}>
      <code>{name}</code> <span>{note}</span>
    </p>
  );
}

export default async function V2KitPage({ params }: Props) {
  const { locale } = await params;
  if (!IS_DEV || !routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const [t, list, works, home, products] = await Promise.all([
    getTranslations('common'),
    getTranslations('servicesList'),
    getTranslations('works'),
    getTranslations('homeV2'),
    getTranslations('homeV2.products'),
  ]);

  const work = (slug: string) => WORKS.find((w) => w.slug === slug);
  const kindOf = (slug: string) => {
    const w = work(slug);
    return w ? workKind(works, w) : { text: '' };
  };
  const known = new Set(SERVICES.map((s) => s.slug));

  const counterItems: CounterItem[] = HOME_SERVICES.filter((slug) => known.has(slug)).map((slug) => {
    return {
      id: slug,
      title: list(`${slug}.title`),
      body: (
        <div className={styles.svcBody}>
          <p>{list(`${slug}.desc`)}</p>
          <ul>
            {(list.raw(`${slug}.items`) as string[]).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
      aside: <PricingArt slug={slug} label={list(`${slug}.title`)} />,
    };
  });

  const nexos = work('nexos-investment');
  const velair = work('velair-experience');
  const highlights = (works.raw('nexos-investment.caseStudy.highlights') as string[]).slice(0, 3);
  const layerTitles = ['Arayüz', 'İş mantığı', 'Altyapı'];
  const withShot = WORKS.filter((w) => w.previews?.desktop).slice(0, 4);
  const withoutShot = WORKS.filter((w) => !w.previews?.desktop);
  const next = work('ambalaj-cini');

  return (
    <NextIntlClientProvider messages={pickMessages(messages, ['common'])}>
      <PageShell bare>
        <StatementHero
          label="StatementHero"
          kicker={home('hero.location')}
          title={home('hero.title')}
          meta={
            <>
              <p>{home('studio.text')}</p>
              <p className="v2-label">StatementHero · Surface · frame bar</p>
            </>
          }
        />

        <Surface tone="light" enter="sheet" label="CounterList">
          <PartLabel name="<Surface tone='light' enter='sheet'> + <SplitHeading> + <CounterList>" note="Sayaç ekranın ortasını geçen satırı izler; açık satır metni DOM'da." />
          <SplitHeading text="" segments={[home('services.h1') + ' ', home('services.h2') + ' ', muted(home('services.h3'))]} size="display" className={styles.headingGap} />
          <CounterList items={counterItems} label={t('services')} />
        </Surface>

        <Surface tone="dark" label="CardStack" enter="sheet">
          <PartLabel name="<CardStack> + <ProjectPanel>" note="Üst ofset 14px adımla, arkadakiler 0.96 / 0.92, gelen 0.94 → 1. Son kartta ekran görüntüsü yok: boş durum." />
          <SplitHeading text={products('heading')} size="display" className={styles.headingGap} />
          <CardStack label={t('projects')}>
            {STACK.map((slug) => {
              const w = work(slug);
              if (!w) return null;
              return (
                <ProjectPanel
                  key={slug}
                  title={works(`${slug}.title`)}
                  meta={`${kindOf(slug).text} · ${w.year}`}
                  kind={kindOf(slug).text}
                  kindLang={kindOf(slug).lang}
                  summary={works(`${slug}.summary`)}
                  href={{ pathname: '/projects/[slug]', params: { slug } }}
                  linkLabel={products('link.site')}
                  previews={w.previews}
                />
              );
            })}
          </CardStack>
        </Surface>

        {velair?.previews?.desktop ? (
          <Surface tone="dark" label="Lens">
            <PartLabel name="<Lens>" note="İmleci izler; dokunmatikte yatay sürükleme, boşta yavaş gezinme. Hareket azaltmada sabit." />
            <Lens src={velair.previews.desktop} alt={works('velair-experience.title')} title={works('velair-experience.title')} />
          </Surface>
        ) : null}

        {nexos?.previews?.desktop && nexos.previews.mobile ? (
          <Surface tone="light" label="DeviceMorph" flush enter="sheet">
            <DeviceMorph desktop={nexos.previews.desktop} mobile={nexos.previews.mobile} name={works('nexos-investment.title')}>
              <PartLabel name="<DeviceMorph>" note="Sabitlenen bölüm; kaydırma pencereyi daraltır." />
              <h2 className="v2-heading">{works('nexos-investment.title')}</h2>
            </DeviceMorph>
          </Surface>
        ) : null}

        {nexos?.previews?.desktop ? (
          <Surface tone="dark" label="LayerStack" flush>
            <LayerStack
              image={nexos.previews.desktop}
              imageAlt={works('nexos-investment.title')}
              layers={highlights.map((text, i) => ({ title: layerTitles[i] ?? '', text }))}
            >
              <PartLabel name="<LayerStack>" note="Katman metinleri vaka çalışmasından; dar ekranda düz liste." />
              <h2 className="v2-heading">{works('nexos-investment.title')}</h2>
              <p className="v2-lead v2-muted">{works('nexos-investment.summary')}</p>
            </LayerStack>
          </Surface>
        ) : null}

        <Surface tone="light" label="ProjectThumb" enter="sheet">
          <PartLabel name="<ProjectThumb>" note={`Ekran görüntüsü olan ${WORKS.length - withoutShot.length}, olmayan ${withoutShot.length} proje. Boş durum tipografik kapak.`} />
          <ul className={styles.thumbs}>
            {[...withShot, ...withoutShot].map((w) => (
              <li key={w.slug}>
                <ProjectThumb title={works(`${w.slug}.title`)} kind={kindOf(w.slug).text} kindLang={kindOf(w.slug).lang} src={w.previews?.desktop} sizes="(max-width: 640px) 100vw, 25vw" />
                <p>{works(`${w.slug}.title`)}</p>
              </li>
            ))}
          </ul>
          <div className={styles.phones}>
            <ProjectThumb title={works('nexos-investment.title')} src={nexos?.previews?.mobile} variant="mobile" />
            <ProjectThumb title={works(`${withoutShot[0]?.slug ?? 'nexos-investment'}.title`)} kind={kindOf(withoutShot[0]?.slug ?? 'nexos-investment').text} kindLang={kindOf(withoutShot[0]?.slug ?? 'nexos-investment').lang} variant="mobile" />
          </div>
        </Surface>

        {next ? (
          <ClosingBlock
            tone="dark"
            next={{
              href: { pathname: '/projects/[slug]', params: { slug: next.slug } },
              title: works(`${next.slug}.title`),
              kind: kindOf(next.slug).text,
              kindLang: kindOf(next.slug).lang,
              image: next.previews?.desktop,
            }}
          />
        ) : null}
      </PageShell>
    </NextIntlClientProvider>
  );
}
