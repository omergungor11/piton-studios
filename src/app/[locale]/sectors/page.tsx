import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { Link } from "@/components/navigation/intent-link";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import StatementHero from "@/components/v2/statement-hero";
import ClosingBlock from "@/components/v2/closing-block";
import { ArrowIcon } from "@/components/v2/icons";
import "@/styles/v2/pages/pages.css";
import JsonLd from "@/components/json-ld";
import { SECTORS, sectorText, sectorFallbackTitle } from "@/lib/sectors";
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
  const t = await getTranslations({ locale, namespace: "sectorsPage" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/sectors",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function SectorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "sectorsPage" });
  const url = absoluteUrl(locale as Locale, "/sectors");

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
              locale: locale as Locale,
              breadcrumbUrl: `${url}#breadcrumb`,
            }),
            "@type": "CollectionPage",
          },
          {
            ...breadcrumbJsonLd([
              { name: "Piton", url: absoluteUrl(locale as Locale, "/") },
              { name: t("title"), url },
            ]),
            "@id": `${url}#breadcrumb`,
          },
        ]}
      />

      <PageShell bare>
        <StatementHero title={t("title")} kicker={t("eyebrow")} size="md" label={t("title")} meta={<p>{t("subtitle")}</p>} />
        <Surface tone="light" enter="sheet" label={t("metaTitle")}>
          <ul className="v2-pages-index">
            {SECTORS.map((sector) => {
              const title = sectorText(messages, sector.slug, "title") ?? sectorFallbackTitle(sector.slug);
              const intro = sectorText(messages, sector.slug, "intro");
              return (
                <li key={sector.slug}>
                  <Link href={{ pathname: "/sectors/[slug]", params: { slug: sector.slug } }}>
                    <h2 className="v2-title">{title}</h2>
                    {intro ? <p className="v2-muted">{intro}</p> : null}
                    <span className="v2-pages-index__meta v2-muted">
                      {sector.workSlugs.length > 0 ? t("projectCount", { count: sector.workSlugs.length }) : null}
                    </span>
                    <ArrowIcon size={22} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Surface>
        <ClosingBlock tone="dark" title={t("ctaTitle")} text={t("ctaSub")} />
      </PageShell>
    </NextIntlClientProvider>
  );
}
