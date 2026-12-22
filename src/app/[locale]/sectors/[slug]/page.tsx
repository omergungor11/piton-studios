import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import LandingPage from "@/components/home-v2/inner/landing-page";
import { getSectorBySlug, getAllSectorSlugs, sectorText, sectorFallbackTitle, messageString } from "@/lib/sectors";
import { localizeSlug, resolveSlug } from "@/lib/slugs";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/site";

const NAMESPACES = ["common", "homeV2", "v2Inner"] as const;

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

// URL parcasi dile gore degisir (src/lib/slugs.ts); sayfa icinde hep kanonik kimlik kullanilir.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getAllSectorSlugs().map((id) => ({ slug: localizeSlug("sectors", id, params.locale) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: urlSlug } = await params;
  const slug = resolveSlug("sectors", urlSlug, locale) ?? "";
  const sector = getSectorBySlug(slug);
  if (!sector) return { title: "Sector Not Found" };

  const messages = await getMessages({ locale });
  const title =
    sectorText(messages, slug, "metaTitle") ??
    sectorText(messages, slug, "title") ??
    sectorFallbackTitle(slug);
  const description =
    sectorText(messages, slug, "metaDescription") ??
    sectorText(messages, slug, "intro") ??
    messageString(messages, ["sectorsPage", "metaDescription"]) ??
    "";

  return buildPageMetadata({
    locale: locale as Locale,
    href: { pathname: "/sectors/[slug]", params: { slug } },
    title,
    description,
  });
}

// JSON-LD (WebPage/CollectionPage, ItemList, BreadcrumbList) gorunumle birlikte LandingPage icinde uretilir.
export default async function SectorPage({ params }: Props) {
  const { locale, slug: urlSlug } = await params;
  setRequestLocale(locale);
  const slug = resolveSlug("sectors", urlSlug, locale) ?? "";
  if (!getSectorBySlug(slug)) notFound();
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <LandingPage kind="sector" slug={slug} />
    </NextIntlClientProvider>
  );
}
