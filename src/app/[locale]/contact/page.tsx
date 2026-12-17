import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { pickMessages } from "@/lib/pick-messages";
import { buildPageMetadata, absoluteUrl, listingPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import type { Locale } from "@/lib/site";
import PageShell from "@/components/page-shell";
import Surface from "@/components/v2/surface";
import { WHATSAPP_URL, PHONE_HREF } from "@/components/v2/contact";
import { Link } from "@/components/navigation/intent-link";
import { ArrowIcon } from "@/components/v2/icons";
import PageHead from "@/components/v2-pages/page-head";
import ContactForm from "@/components/v2-pages/contact-form";

const NAMESPACES = ["contact", "common", "v2Pages"] as const;

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/piton-studios" },
  { label: "Instagram", href: "https://instagram.com/pitonstudios" },
  { label: "Behance", href: "https://www.behance.net/pitonstudios" },
  { label: "GitHub", href: "https://github.com/omergungor11" },
  { label: "Dribbble", href: "https://dribbble.com/omer-faruk-arlec" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100089359021738" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~014180d98345b05f82" },
  { label: "Fiverr", href: "https://www.fiverr.com/users/pitonstudios/portfolio" },
] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta" });

  return buildPageMetadata({
    locale: locale as Locale,
    href: "/contact",
    title: t("contact.title"),
    description: t("contact.description"),
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const l = locale as Locale;
  const tm = await getTranslations({ locale, namespace: "pageMeta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const t = await getTranslations({ locale, namespace: "contact" });
  const tp = await getTranslations({ locale, namespace: "v2Pages.contact" });
  const url = absoluteUrl(l, "/contact");

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={listingPageJsonLd({
          type: "ContactPage",
          url,
          name: tm("contact.title"),
          description: tm("contact.description"),
          locale: l,
          crumbs: [
            { name: "Piton", url: absoluteUrl(l, "/") },
            { name: tc("contact"), url },
          ],
        })}
      />
      <PageShell bare>
        <PageHead title={tp("title")} lead={tp("lead")} label={tc("contact")} />
        <Surface tone="light" enter="sheet" label={t("formTag")} className="v2-pages-contact">
          <div className="v2-pages-contact__channels">
            <h2 className="v2-visually-hidden">{tp("channels")}</h2>
            <ul className="v2-pages-channels">
              <li>
                <a href="mailto:hi@pitonstudios.com">
                  <span className="v2-label v2-muted">{t("email")}</span>
                  <span className="v2-pages-channels__value">hi@pitonstudios.com</span>
                  <span className="v2-pages-channels__note">{tp("emailNote")}</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <span className="v2-label v2-muted">{t("whatsapp")}</span>
                  <span className="v2-pages-channels__value">+90 543 950 07 50</span>
                  <span className="v2-pages-channels__note">{tp("whatsappNote")}</span>
                </a>
              </li>
              <li>
                <a href={PHONE_HREF}>
                  <span className="v2-label v2-muted">{t("phone")}</span>
                  <span className="v2-pages-channels__value">+90 543 950 07 50</span>
                  <span className="v2-pages-channels__note">{tp("phoneNote")}</span>
                </a>
              </li>
              <li>
                <div>
                  <span className="v2-label v2-muted">{t("studio")}</span>
                  <span className="v2-pages-channels__value">{t("studioLocation")}</span>
                  <span className="v2-pages-channels__note">{tp("studioNote")}</span>
                </div>
              </li>
            </ul>
            <nav aria-label={tp("socials")} className="v2-pages-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="v2-link">
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
          <ContactForm />
        </Surface>
        <Surface tone="dark" enter="sheet" label={tc("projects")} className="v2-pages-outro">
          <h2 className="v2-heading">{tp("projectsTitle")}</h2>
          <Link href="/projects" className="v2-button">
            {tp("projectsCta")} <ArrowIcon />
          </Link>
        </Surface>
      </PageShell>
    </NextIntlClientProvider>
  );
}
