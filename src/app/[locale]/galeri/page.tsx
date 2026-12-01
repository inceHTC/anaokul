import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/galeri">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "galleryPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/galeri"),
  };
}

export default function GalleryPage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("galleryPage");

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />
      <section aria-label={t("title")}>
        <Container>
          <GalleryGrid />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
