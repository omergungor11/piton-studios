import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { buildPageMetadata, absoluteUrl, listingPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { SERVICES } from "@/lib/data";
import { getLocalizedService } from "@/lib/content-i18n";
import type { Locale } from "@/lib/site";
import { Link } from "@/components/navigation/intent-link";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import StatementHero from "@/components/v2/statement-hero";
import SplitHeading from "@/components/v2/split-heading";
import CounterList, { type CounterItem } from "@/components/v2/counter-list";
import ClosingBlock from "@/components/v2/closing-block";
import { ArrowIcon } from "@/components/v2/icons";
import ServiceAside from "@/components/v2-services/service-aside";
import "@/styles/v2/pages/services.css";

const NAMESPACES = ["common"] as const;
const IMPACT_DIMS = ["automation", "ai", "performance", "visibility", "conversion", "maintenance"] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/services",
    title: t("services.title"),
    description: t("services.description"),
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const l = locale as Locale;
  const tm = await getTranslations({ locale, namespace: "pageMeta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  const ts = await getTranslations({ locale, namespace: "servicesList" });
  const tv = await getTranslations({ locale, namespace: "serviceVisuals" });
  const tx = await getTranslations({ locale, namespace: "v2Services" });
  const ti = await getTranslations({ locale, namespace: "impact" });
  const url = absoluteUrl(l, "/services");

  const rows: CounterItem[] = SERVICES.map((service) => {
    const items = ts.raw(`${service.slug}.items`) as string[];
    return {
      id: service.slug,
      title: ts(`${service.slug}.title`),
      meta: t(`filterCat.${service.cat}`),
      body: (
        <div className="v2-services__row">
          <p className="v2-services__desc">{ts(`${service.slug}.desc`)}</p>
          <ul className="v2-services__items">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href={{ pathname: "/services/[slug]", params: { slug: service.slug } }}
            className="v2-link v2-services__more"
            aria-label={`${tx("list.details")}: ${ts(`${service.slug}.title`)}`}
          >
            {tx("list.details")} <ArrowIcon />
          </Link>
        </div>
      ),
      aside: <ServiceAside slug={service.slug} label={tv.has(`${service.slug}.alt`) ? tv(`${service.slug}.alt`) : ts(`${service.slug}.title`)} />,
    };
  });

  const jsonItems = await Promise.all(
    SERVICES.map(async (service) => ({
      name: (await getLocalizedService(l, service.slug))?.title ?? service.title,
      url: absoluteUrl(l, { pathname: "/services/[slug]", params: { slug: service.slug } }),
    }))
  );

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={listingPageJsonLd({
          url,
          name: tm("services.title"),
          description: tm("services.description"),
          locale: l,
          crumbs: [
            { name: "Piton", url: absoluteUrl(l, "/") },
            { name: tc("services"), url },
          ],
          items: jsonItems,
        })}
      />
      <PageShell bare>
        <StatementHero
          kicker={t("title")}
          title={tx("hero.title")}
          size="md"
          label={tc("services")}
          meta={<p>{t("subtitle")}</p>}
        />

        <Surface tone="light" enter="sheet" label={tc("services")}>
          <SplitHeading text={tx("list.title", { count: SERVICES.length })} size="display" className="v2-services__heading" />
          <CounterList items={rows} label={tx("list.label")} />
        </Surface>

        <Surface tone="dark" enter="sheet" label={ti("dimsLabel")}>
          <div className="v2-services__impact">
            <div className="v2-services__impact-lead">
              <SplitHeading text={(ti.raw("title") as string).replace(/<\/?accent>/g, "")} size="heading" />
              <p className="v2-lead v2-muted">{ti("desc")}</p>
            </div>
            <ul className="v2-services__dims" aria-label={ti("dimsLabel")}>
              {IMPACT_DIMS.map((id) => (
                <li key={id}>
                  <h3 className="v2-services__dim-title">{ti(`dims.${id}.label`)}</h3>
                  <p className="v2-services__dim-head">{ti(`dims.${id}.head`)}</p>
                  <p className="v2-muted">{ti(`dims.${id}.detail`)}</p>
                </li>
              ))}
            </ul>
            <p className="v2-services__note v2-muted">{ti("note")}</p>
          </div>
        </Surface>

        <ClosingBlock tone="light" title={t("ctaTitle")} text={t("ctaSub")} />
      </PageShell>
    </NextIntlClientProvider>
  );
}
