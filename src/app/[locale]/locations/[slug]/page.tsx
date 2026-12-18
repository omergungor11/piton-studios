import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import LandingPage from "@/components/home-v2/inner/landing-page";
import { getLocationBySlug, getAllLocationSlugs } from "@/lib/locations";
import { landingText } from "@/lib/landing";
import { localizeSlug, resolveSlug } from "@/lib/slugs";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/site";

const NAMESPACES = ["common", "homeV2", "v2Inner"] as const;

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

// URL parcasi dile gore degisir (src/lib/slugs.ts); sayfa icinde hep kanonik kimlik kullanilir.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getAllLocationSlugs().map((id) => ({ slug: localizeSlug("locations", id, params.locale) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: urlSlug } = await params;
  const slug = resolveSlug("locations", urlSlug, locale) ?? "";
  if (!getLocationBySlug(slug)) return {};
  const messages = await getMessages({ locale });
  const text = landingText(messages, "locationItems", slug);
  return buildPageMetadata({
    locale: locale as Locale,
    href: { pathname: "/locations/[slug]", params: { slug } },
    title: text.metaTitle,
    description: text.metaDescription,
  });
}

// JSON-LD (WebPage/CollectionPage, ItemList, BreadcrumbList) gorunumle birlikte LandingPage icinde uretilir.
export default async function LocationPage({ params }: Props) {
  const { locale, slug: urlSlug } = await params;
  setRequestLocale(locale);
  const slug = resolveSlug("locations", urlSlug, locale) ?? "";
  if (!getLocationBySlug(slug)) notFound();
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <LandingPage kind="location" slug={slug} />
    </NextIntlClientProvider>
  );
}
