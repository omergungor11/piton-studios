import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import LandingHubPage from "@/components/home-v2/inner/landing-hub-page";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/site";

const SolutionsSPACES = ["common", "homeV2", "v2Inner"] as const;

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

// JSON-LD (CollectionPage + BreadcrumbList) gorunumle birlikte LandingHubPage icinde uretilir.
export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={pickMessages(messages, SolutionsSPACES)}>
      <LandingHubPage kind="solution" />
    </NextIntlClientProvider>
  );
}
