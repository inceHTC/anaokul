import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { programs } from "@content/programs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { Hero } from "@/components/sections/Hero";
import { Methodology } from "@/components/sections/Methodology";
import { Principles } from "@/components/sections/Principles";
import { ProgramGrid } from "@/components/sections/ProgramGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return { alternates: alternatesFor(locale, "/") };
}

export default function HomePage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Principles locale={locale} />
      <ProgramGrid locale={locale} />
      <Methodology />
      <GalleryStrip locale={locale} />
      <Testimonials locale={locale} />
      <BlogTeaser locale={locale} />
      <CtaBand />
      <PreschoolJsonLd locale={locale} />
    </>
  );
}

async function PreschoolJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const tf = await getTranslations({ locale, namespace: "footer" });
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Preschool",
        name: t("siteName"),
        description: t("description"),
        url: absoluteUrl(locale, "/"),
        email: tf("email"),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Örnek Sokak No: 1",
          addressLocality: "İstanbul",
          addressCountry: "TR",
        },
        openingHours: "Mo-Fr 07:30-18:30",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Programs",
          itemListElement: programs.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: p.title[locale],
              description: p.summary[locale],
              url: absoluteUrl(locale, {
                pathname: "/programlar/[slug]",
                params: { slug: p.slug },
              }),
            },
          })),
        },
      }}
    />
  );
}
