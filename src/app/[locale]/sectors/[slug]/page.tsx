import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import RelatedSolutions from "@/components/related-solutions";
import { getSolutionsBySector } from "@/lib/solutions";
import LandingView from "@/components/landing-view";
import { landingText, landingRelations, type LandingText } from "@/lib/landing";
import { localizeSlug, resolveSlug } from "@/lib/slugs";
import {
  getSectorBySlug,
  getAllSectorSlugs,
  sectorText,
  sectorFallbackTitle,
  messageString,
} from "@/lib/sectors";
import { buildPageMetadata, absoluteUrl } from "@/lib/seo";
import type { Locale } from "@/lib/site";

// PageShell istemci bileseni yalnizca `common` namespace'ini kullaniyor;
// sayfanin geri kalani sunucuda cozulur, istemciye fazladan mesaj gitmez.
const NAMESPACES = ["common"] as const;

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

export default async function SectorPage({ params }: Props) {
  const { locale, slug: urlSlug } = await params;
  setRequestLocale(locale);
  const slug = resolveSlug("sectors", urlSlug, locale) ?? "";

  const sector = getSectorBySlug(slug);
  if (!sector) notFound();

  const loc = locale as Locale;
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "sectorsPage" });

  const read = (key: string) => sectorText(messages, slug, key);
  const numbered = (key: string, count: number) =>
    Array.from({ length: count }, (_, i) => read(`${key}.${i + 1}`)).filter((v): v is string => Boolean(v));

  const title = read("title") ?? sectorFallbackTitle(slug);
  const intro = read("intro");
  const text: LandingText = {
    title,
    metaTitle: read("metaTitle") ?? title,
    metaDescription: read("metaDescription") ?? intro ?? "",
    intro,
    bullets: numbered("bullets", 5),
    painTitle: read("painTitle"),
    painPoints: numbered("painPoints", 3),
    // Opsiyonel duzyazi: ceviri anahtari yoksa bolum render edilmez.
    detail: numbered("detail", 3),
    ctaText: read("ctaText"),
  };

  // Gorunen sozlesme `sectorsPage.detailTitle` ceviri anahtari; yoksa bolum basligi bos kalmasin diye bolum hic cikmaz.
  const detailTitle = messageString(messages, ["sectorsPage", "detailTitle"]);
  if (!detailTitle) text.detail = [];

  const relatedSolutions = getSolutionsBySector(slug).map((x) => ({
    slug: x.slug,
    title: landingText(messages, "solutionItems", x.slug).title,
  }));

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <LandingView
        variant="sector"
        pageType="CollectionPage"
        locale={loc}
        messages={messages}
        url={absoluteUrl(loc, { pathname: "/sectors/[slug]", params: { slug } })}
        text={text}
        relations={landingRelations(messages, loc, { ...sector, blogKeys: sector.blogSlugs ?? [] })}
        ui={{
          eyebrow: t("eyebrow"),
          whatWeDo: t("whatWeDo"),
          detailTitle: detailTitle ?? "",
          relatedProjects: t("relatedProjects"),
          relatedServices: t("relatedServices"),
          relatedFaq: t("relatedFaq"),
          relatedPosts: t("relatedPosts"),
          viewAll: t("viewAll"),
          ctaTitle: t("ctaTitle"),
          ctaSub: t("ctaSub"),
          ctaButton: t("ctaButton"),
        }}
        parent={{ name: t("title"), href: "/sectors" }}
        extra={relatedSolutions.length > 0 ? <RelatedSolutions items={relatedSolutions} /> : null}
      />
    </NextIntlClientProvider>
  );
}
