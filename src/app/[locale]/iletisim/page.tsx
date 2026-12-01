import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/iletisim">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/iletisim"),
  };
}

// Örnek konum: İstanbul'da genel bir bölge (gerçek bir kurum adresi değildir).
const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=29.020%2C40.982%2C29.045%2C40.996&layer=mapnik";

export default function ContactPage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("contactPage");
  const tf = useTranslations("footer");
  const tm = useTranslations("meta");

  const detail = "rounded-2xl bg-surface p-6 ring-1 ring-line";

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />

      <Container className="grid gap-8 pb-20 sm:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <section
          aria-label={t("details.label")}
          className="space-y-4 lg:col-span-5"
        >
          <div className={detail}>
            <h2 className="text-lg">{t("details.addressTitle")}</h2>
            <address className="mt-2 leading-relaxed text-ink-muted not-italic">
              {tf("address")}
            </address>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className={detail}>
              <h2 className="text-lg">{t("details.hoursTitle")}</h2>
              <p className="mt-2 leading-relaxed text-ink-muted">
                {tf("hours")}
                <br />
                {tf("hoursNote")}
              </p>
            </div>
            <div className={detail}>
              <h2 className="text-lg">{t("details.emailTitle")}</h2>
              <a
                href={`mailto:${tf("email")}`}
                className="link-draw mt-2 inline-block text-link"
              >
                {tf("email")}
              </a>
              <h2 className="mt-4 text-lg">{t("details.phoneTitle")}</h2>
              <p className="mt-1 text-ink-muted">{tf("phone")}</p>
            </div>
          </div>

          <a
            href="https://wa.me/"
            rel="noopener noreferrer"
            target="_blank"
            className="btn-press flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-ink px-6 py-4 font-semibold text-bg"
          >
            <span className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
                <path
                  d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 8.5c.2-.4.5-.5.8-.5h.5l.9 2-.6.8c.4.9 1.2 1.7 2.1 2.1l.8-.6 2 .9v.5c0 .3-.1.6-.5.8-.7.4-1.6.4-2.5 0a8 8 0 0 1-3.9-3.9c-.4-.9-.4-1.8 0-2.5Z"
                  fill="currentColor"
                />
              </svg>
              {t("details.whatsapp")}
            </span>
            <span className="text-sm font-normal opacity-80">
              {t("details.whatsappNote")}
            </span>
          </a>

          <figure className="overflow-hidden rounded-2xl ring-1 ring-line">
            <iframe
              title={t("mapTitle")}
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="block aspect-[4/3] w-full border-0"
            />
            <figcaption className="bg-surface px-4 py-2 text-xs text-ink-muted">
              {t("mapNote")}
            </figcaption>
          </figure>
        </section>
      </Container>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Preschool",
          name: tm("siteName"),
          url: absoluteUrl(locale, "/"),
          email: tf("email"),
          address: {
            "@type": "PostalAddress",
            streetAddress: "Örnek Sokak No: 1",
            addressLocality: "İstanbul",
            addressCountry: "TR",
          },
          openingHours: "Mo-Fr 07:30-18:30",
        }}
      />
    </>
  );
}
