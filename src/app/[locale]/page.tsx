import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import JsonLd from "@/components/json-ld";
import { buildPageMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/site";
import HomeV2 from "@/components/home-v2/home-v2";

// Yeni anasayfa (site-v2) sunucuda render edilir; istemci tarafında çeviri okuyan bileşeni yok.
const NAMESPACES = ["common", "homeV2"] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/",
    title: t("home.title"),
    description: t("home.description"),
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(locale as Locale)]} />
      <HomeV2 />
    </NextIntlClientProvider>
  );
}
