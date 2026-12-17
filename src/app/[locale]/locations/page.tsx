import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { Link } from "@/components/navigation/intent-link";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import StatementHero from "@/components/v2/statement-hero";
import SplitHeading from "@/components/v2/split-heading";
import ClosingBlock from "@/components/v2/closing-block";
import { ArrowIcon } from "@/components/v2/icons";
import "@/styles/v2/pages/pages.css";
import JsonLd from "@/components/json-ld";
import { LOCATIONS, type Location } from "@/lib/locations";
import { landingText } from "@/lib/landing";
import {
  buildPageMetadata,
  absoluteUrl,
  organizationJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import type { Locale } from "@/lib/site";

const NAMESPACES = ["common"] as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "locationsPage" });
  return buildPageMetadata({
    locale: locale as Locale,
    href: "/locations",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function LocationsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = locale as Locale;
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "locationsPage" });
  const url = absoluteUrl(loc, "/locations");

  const groups: { region: Location["region"]; items: Location[] }[] = [
    { region: "cyprus", items: LOCATIONS.filter((l) => l.region === "cyprus") },
    { region: "turkey", items: LOCATIONS.filter((l) => l.region === "turkey") },
  ];

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({
              url,
              name: t("metaTitle"),
              description: t("metaDescription"),
              locale: loc,
              breadcrumbUrl: `${url}#breadcrumb`,
            }),
            "@type": "CollectionPage",
          },
          {
            ...breadcrumbJsonLd([
              { name: "Piton", url: absoluteUrl(loc, "/") },
              { name: t("title"), url },
            ]),
            "@id": `${url}#breadcrumb`,
          },
        ]}
      />

      <PageShell bare>
        <StatementHero title={t("title")} kicker={t("eyebrow")} size="md" label={t("title")} meta={<p>{t("subtitle")}</p>} />
        {groups.map((group, gi) => (
          <Surface key={group.region} tone={gi % 2 === 0 ? "light" : "dark"} enter="sheet" label={t(group.region)}>
            <SplitHeading size="heading" text={t(group.region)} />
            {/* Proje sayisi gosterilmez: sehir sayfasindaki projelerin bir kismi sektor referansidir,
                o sehirde yapilmis is gibi okunmamali. */}
            <ul className="v2-pages-cityindex">
              {group.items.map((l) => {
                const text = landingText(messages, "locationItems", l.slug);
                return (
                  <li key={l.slug}>
                    <Link href={{ pathname: "/locations/[slug]", params: { slug: l.slug } }}>
                      <h3 className="v2-title">{text.title}</h3>
                      {text.intro ? <p className="v2-muted">{text.intro}</p> : null}
                      <ArrowIcon size={22} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Surface>
        ))}
        <ClosingBlock tone={groups.length % 2 === 0 ? "light" : "dark"} title={t("ctaTitle")} text={t("ctaSub")} />
      </PageShell>
    </NextIntlClientProvider>
  );
}
