import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "İlke Anaokulu";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({
    locale,
    namespace: "home.hero.slides.enrol",
  });
  const tm = await getTranslations({ locale, namespace: "meta" });
  return renderOg({
    eyebrow: t("eyebrow"),
    title: t("title"),
    footer: tm("siteName"),
  });
}
