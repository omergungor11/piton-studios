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
import { SOLUTIONS } from "@/lib/solutions";
import { landingText } from "@/lib/landing";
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
  const t = await getTranslations({ locale, namespace: "solutionsPage" });
  return buildPageMetadata({
    locale: locale as Locale,
    href: "/solutions",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = locale as Locale;
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "solutionsPage" });
  const url = absoluteUrl(loc, "/solutions");

  // Sektor sirasi sectors.ts ile ayni kalsin; cozumu olmayan sektor atlanir.
  const groups = SECTORS.map((sector) => ({
    sector,
    items: SOLUTIONS.filter((x) => x.sectorSlug === sector.slug),
  })).filter((g) => g.items.length > 0);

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
        <Surface tone="light" enter="sheet" label={t("metaTitle")}>
          {groups.map(({ sector, items }) => (
            <section key={sector.slug} className="v2-pages-group">
              <h2 className="v2-title">
                {sectorText(messages, sector.slug, "title") ?? sectorFallbackTitle(sector.slug)}
              </h2>
              <ul className="v2-pages-index v2-pages-index--compact">
                {items.map((x) => {
                  const text = landingText(messages, "solutionItems", x.slug);
                  return (
                    <li key={x.slug}>
                      <Link href={{ pathname: "/solutions/[slug]", params: { slug: x.slug } }}>
                        <h3 className="v2-title">{text.title}</h3>
                        {text.intro ? <p className="v2-muted">{text.intro}</p> : null}
                        <ArrowIcon size={22} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </Surface>
        <ClosingBlock tone="dark" title={t("ctaTitle")} text={t("ctaSub")} />
      </PageShell>
    </NextIntlClientProvider>
  );
}
