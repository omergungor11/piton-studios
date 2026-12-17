import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { buildPageMetadata, absoluteUrl, listingPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import type { Locale } from "@/lib/site";
import { WORKS } from "@/lib/data";
import { AREA_KEYS, CAPABILITIES, STUDIO, TIMELINE, worksInArea } from "@/lib/studio-stats";
import { Link } from "@/components/navigation/intent-link";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import SplitHeading from "@/components/v2/split-heading";
import ClosingBlock from "@/components/v2/closing-block";
import { workKind } from "@/components/v2/work-kind";
import SqueezeHero from "@/components/v2-about/squeeze-hero";
import YearsLedger, { type LedgerYear } from "@/components/v2-about/years-ledger";
import "@/styles/v2/pages/about.css";

const NAMESPACES = ["common", "v2About"] as const;

/** Müşteri adları özel isim: çevrilmez (eski sayfadan aynen). */
const CLIENTS = [
  "Velis LTD", "BT Elevator", "Gel Gez Gör", "Nexos Investment",
  "Ambalaj Cini", "ISUZU Bursa", "Alert Mühendislik", "Aydin Transfer",
];

/** Yetenek listesi: en az iki projede geçen etiketler (eski yetenek haritasıyla aynı seçim). */
const CAPABILITY_TAGS = CAPABILITIES.filter((c) => c.count >= 2).slice(0, 24);

const NUMBERS = [
  { id: "projects", value: STUDIO.projects },
  { id: "disciplines", value: STUDIO.disciplines },
  { id: "years", value: STUDIO.years },
  { id: "clients", value: STUDIO.clients },
] as const;

const stripAccent = (s: string) => s.replace(/<\/?accent>/g, "");

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/about",
    title: t("about.title"),
    description: t("about.description"),
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const l = locale as Locale;
  const [tm, tc, t, ts, tw, tAreas, tv] = await Promise.all([
    getTranslations({ locale, namespace: "pageMeta" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "about" }),
    getTranslations({ locale, namespace: "aboutSections" }),
    getTranslations({ locale, namespace: "works" }),
    getTranslations({ locale, namespace: "areas" }),
    getTranslations({ locale, namespace: "v2About" }),
  ]);
  const url = absoluteUrl(l, "/about");

  const titleOf = (slug: string, fallback: string) => (tw.has(`${slug}.title`) ? tw(`${slug}.title`) : fallback);
  const heading = (t.raw("heading") as string).replace("{accent}", t("headingAccent"));
  const values = ts.raw("values.items") as { title: string; desc: string }[];

  const years: LedgerYear[] = TIMELINE.map((entry) => {
    const inYear = WORKS.filter((w) => Number(w.year) === entry.year);
    // Ekran görüntüsü olanlar önce: yılın ilk satırı dolu görünsün; boş kapaklar arkadan gelir.
    const sorted = [...inYear].sort((a, b) => Number(Boolean(b.previews?.desktop)) - Number(Boolean(a.previews?.desktop)));
    const noteKey = `timeline.notes.${entry.year}`;
    return {
      year: entry.year,
      note: ts.has(noteKey) ? ts(noteKey) : undefined,
      countLabel: ts("timeline.projectCount", { count: inYear.length }),
      works: sorted.map((w) => {
        const kind = workKind(tw, w);
        return { slug: w.slug, title: titleOf(w.slug, w.title), kind: kind.text, kindLang: kind.lang, image: w.previews?.desktop };
      }),
    };
  });

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={listingPageJsonLd({
          type: "AboutPage",
          url,
          name: tm("about.title"),
          description: tm("about.description"),
          locale: l,
          crumbs: [
            { name: "Piton", url: absoluteUrl(l, "/") },
            { name: tc("about"), url },
          ],
        })}
      />
      <PageShell bare>
        <SqueezeHero states={tv.raw("squeeze.states") as string[]} summary={tv("squeeze.summary")} label={tc("about")} />

        <Surface tone="light" enter="sheet" label={tv("studio.label")} className="v2-about-studio">
          <div className="v2-about-studio__intro">
            <SplitHeading as="h1" size="display" text={heading} className="v2-about-studio__h1" />
            <div className="v2-about-studio__story">
              <p className="v2-lead" data-reveal="fade">{t("desc")}</p>
              <p data-reveal="fade">{ts("story.p1")}</p>
              <p data-reveal="fade">{ts("story.p2")}</p>
              <blockquote className="v2-about-studio__quote" data-reveal="fade">
                <p>{t("quote")}</p>
                <cite className="v2-muted">{t("quoteAuthor")}</cite>
              </blockquote>
            </div>
          </div>

          <div className="v2-about-values">
            <SplitHeading as="h2" size="title" text={ts("values.title")} />
            <ul className="v2-about-values__list">
              {values.map((v, i) => (
                <li key={v.title} data-reveal="rise" style={{ "--i": i } as CSSProperties}>
                  <h3 className="v2-title">{v.title}</h3>
                  <p className="v2-muted">{v.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurucu: fotoğraf gelince bu bloğun soluna (v2-about-founder__photo, 4:5) girecek. Şimdilik yalnız metin. */}
          <div className="v2-about-founder">
            <SplitHeading as="h2" size="title" text={ts("team.title")} />
            <div className="v2-about-founder__body" data-reveal="fade">
              <p className="v2-heading v2-about-founder__name">{tv("studio.founderName")}</p>
              <p className="v2-label v2-muted">{ts("team.role")}</p>
              <p className="v2-lead">{ts("team.desc")}</p>
            </div>
          </div>

          <div className="v2-about-clients">
            <SplitHeading as="h2" size="title" text={ts("clients.title")} />
            <ul className="v2-about-clients__list" data-reveal="fade">
              {CLIENTS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </Surface>

        <Surface tone="dark" enter="sheet" label={tv("years.label")} className="v2-about-work">
          <div className="v2-about-numbers">
            <SplitHeading as="h2" size="heading" text={stripAccent(ts.raw("numbers.title") as string)} />
            <p className="v2-lead v2-muted v2-about-numbers__desc">{ts("numbers.desc")}</p>
            <dl className="v2-about-numbers__list">
              {NUMBERS.map((n, i) => (
                <div key={n.id} data-reveal="rise" style={{ "--i": i } as CSSProperties}>
                  <dt>
                    <span className="v2-about-numbers__label">{ts(`numbers.${n.id}.label`)}</span>
                    <span className="v2-muted">{ts(`numbers.${n.id}.sub`)}</span>
                  </dt>
                  <dd>{n.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="v2-about-years">
            <header className="v2-about-years__head">
              <SplitHeading as="h2" size="heading" text={tv("years.title", { count: STUDIO.projects })} />
              <p className="v2-lead v2-muted">{tv("years.desc")}</p>
            </header>
            <YearsLedger years={years} />
          </div>
        </Surface>

        <Surface tone="light" enter="sheet" label={tv("capabilities.label")} className="v2-about-caps">
          <header className="v2-about-caps__head">
            <SplitHeading as="h2" size="heading" text={stripAccent(ts.raw("capabilities.title") as string)} />
            <p className="v2-lead v2-muted">{ts("capabilities.desc")}</p>
          </header>

          <ul className="v2-about-areas">
            {AREA_KEYS.map((key) => {
              const list = worksInArea(key);
              return (
                <li key={key} className="v2-about-areas__row">
                  <h3 className="v2-title">{tAreas(`${key}.label`)}</h3>
                  <p className="v2-about-areas__desc">{tAreas(`${key}.desc`)}</p>
                  <p className="v2-about-areas__works">
                    <span className="v2-muted">{ts("capabilities.projectCount", { count: list.length })}</span>
                    {list.slice(0, 4).map((w) => (
                      <Link key={w.slug} href={{ pathname: "/projects/[slug]", params: { slug: w.slug } }} className="v2-link">
                        {titleOf(w.slug, w.title)}
                      </Link>
                    ))}
                  </p>
                </li>
              );
            })}
          </ul>

          <ul className="v2-about-tags" aria-label={tv("capabilities.label")}>
            {CAPABILITY_TAGS.map((c) => (
              <li key={c.key} lang="en" style={{ "--w": c.ratio } as CSSProperties}>
                {c.key}
                <sup>{c.count}</sup>
              </li>
            ))}
          </ul>
        </Surface>

        <ClosingBlock
          tone="dark"
          title={ts("cta.title")}
          text={ts("cta.desc")}
          next={{ href: "/projects", title: tc("projects"), image: WORKS.find((w) => w.slug === "nexos-investment")?.previews?.desktop }}
        />
      </PageShell>
    </NextIntlClientProvider>
  );
}
