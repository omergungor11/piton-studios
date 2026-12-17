import type { Metadata } from "next";
import type { ReactElement } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { buildPageMetadata, absoluteUrl, listingPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { WORKS, type Work } from "@/lib/data";
import { PROJECT_LIST_WORKS, SHOWCASE_HIDDEN_SLUGS } from "@/lib/project-list";
import { AREA_KEYS, isInArea } from "@/lib/studio-stats";
import { getLocalizedProject } from "@/lib/content-i18n";
import type { Locale } from "@/lib/site";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import SplitHeading from "@/components/v2/split-heading";
import CounterList from "@/components/v2/counter-list";
import ClosingBlock from "@/components/v2/closing-block";
import { workKind } from "@/components/v2/work-kind";
import ProjectsWall, { type WallItem } from "@/components/v2-projects/projects-wall";
import ProjectsDirectory, { type DirectoryRow, type DirectoryArea } from "@/components/v2-projects/projects-directory";
import { Link } from "@/components/navigation/intent-link";
import "@/styles/v2/pages/projects.css";

const NAMESPACES = ["projectsPage", "v2Projects", "common"] as const;

const DELIVERY_EXAMPLE_SLUGS = {
  discovery: "emlak-sync",
  design: "fur-crm",
  build: "nexos-investment",
  test: "deprem-erken-uyari",
  launch: "odeme-takip-botu",
  grow: "ambalaj-cini",
} as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/projects",
    title: t("projects.title"),
    description: t("projects.description"),
  });
}

export default async function Page({ params }: Props): Promise<ReactElement> {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const [messages, tm, tc, tw, ta, tp, tv, td] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "pageMeta" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "works" }),
    getTranslations({ locale, namespace: "areas" }),
    getTranslations({ locale, namespace: "projectsPage" }),
    getTranslations({ locale, namespace: "v2Projects" }),
    getTranslations({ locale, namespace: "delivery" }),
  ]);

  const localizedTitle = (work: Work): string =>
    tw.has(`${work.slug}.title`) ? tw(`${work.slug}.title`) : work.title;

  const rows: DirectoryRow[] = PROJECT_LIST_WORKS.map((work) => {
    const kind = workKind(tw, work);
    return {
      slug: work.slug,
      title: localizedTitle(work),
      kind: kind.text,
      kindLang: kind.lang,
      year: work.year,
      preview: work.previews?.desktop,
      areas: AREA_KEYS.filter((key) => isInArea(work, key)),
    };
  });
  const areas: DirectoryArea[] = AREA_KEYS.map((key) => ({
    key,
    label: ta(`${key}.label`),
    count: rows.filter((row) => row.areas.includes(key)).length,
  }));

  // Duvar: gercek ekran goruntusu olan projeler, uc siraya dagitilir.
  const wallItems: WallItem[] = WORKS.flatMap((work): WallItem[] => {
    const src = work.previews?.desktop;
    if (!src || SHOWCASE_HIDDEN_SLUGS.has(work.slug)) return [];
    return [{ slug: work.slug, title: localizedTitle(work), src }];
  });
  const wallRows = [0, 1, 2].map((r) => wallItems.filter((_, i) => i % 3 === r).slice(0, 12));

  const steps = ["discovery", "design", "build", "test", "launch", "grow"] as const;
  const counterItems = steps.map((step) => {
    const slug = DELIVERY_EXAMPLE_SLUGS[step];
    const work = WORKS.find((project) => project.slug === slug);
    return {
      id: step,
      title: td(`steps.${step}.name`),
      meta: td(`steps.${step}.duration`),
      body: (
        <div className="v2-projects-step">
          <p className="v2-projects-step__detail">{td(`steps.${step}.detail`)}</p>
          <ul className="v2-projects-step__items">
            {(td.raw(`steps.${step}.items`) as string[]).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <dl className="v2-projects-step__facts">
            <div>
              <dt>{td("labelOutput")}</dt>
              <dd>{td(`steps.${step}.output`)}</dd>
            </div>
            <div>
              <dt>{td("labelYou")}</dt>
              <dd>{td(`steps.${step}.you`)}</dd>
            </div>
          </dl>
          {work ? (
            <Link
              href={{ pathname: "/projects/[slug]", params: { slug } }}
              className="v2-link v2-projects-step__example"
            >
              {td("labelExample")}: {localizedTitle(work)}
            </Link>
          ) : null}
        </div>
      ),
    };
  });

  const url = absoluteUrl(l, "/projects");
  const items = await Promise.all(
    PROJECT_LIST_WORKS.map(async (work) => ({
      name: (await getLocalizedProject(l, work.slug))?.title ?? work.title,
      url: absoluteUrl(l, { pathname: "/projects/[slug]", params: { slug: work.slug } }),
    }))
  );

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={listingPageJsonLd({
          url,
          name: tm("projects.title"),
          description: tm("projects.description"),
          locale: l,
          crumbs: [
            { name: "Piton", url: absoluteUrl(l, "/") },
            { name: tc("projects"), url },
          ],
          items,
        })}
      />
      <PageShell bare>
        <section className="v2-projects-hero" data-v2-surface="dark" data-v2-section={tp("title")}>
          <ProjectsWall rows={wallRows} />
          <div className="v2-projects-hero__text">
            <SplitHeading as="h1" size="display-lg" hero text={tv("heroTitle")} className="v2-projects-hero__title" />
            <p className="v2-projects-hero__meta">{tp("subtitle")}</p>
          </div>
        </section>

        <Surface tone="light" enter="sheet" label={tv("directoryLabel")}>
          <SplitHeading as="h2" size="heading" text={tv("directoryTitle")} />
          <ProjectsDirectory rows={rows} areas={areas} />
        </Surface>

        <Surface tone="dark" enter="sheet" label={tv("processLabel")}>
          <SplitHeading as="h2" size="heading" text={tv("processTitle")} />
          <p className="v2-lead v2-muted v2-projects-process__lead">{td("desc")}</p>
          <div className="v2-projects-process__list">
            <CounterList items={counterItems} headingLevel="h3" label={tv("processLabel")} />
          </div>
        </Surface>

        <ClosingBlock />
      </PageShell>
    </NextIntlClientProvider>
  );
}
