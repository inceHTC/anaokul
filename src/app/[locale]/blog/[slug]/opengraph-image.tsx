import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getPost } from "@/lib/blog";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "İlke Anaokulu blog";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const post = await getPost(locale, slug);
  const tb = await getTranslations({ locale, namespace: "blog" });
  const tm = await getTranslations({ locale, namespace: "meta" });

  return renderOg({
    eyebrow: post
      ? `Blog · ${tb("readingTime", { minutes: post.meta.readingTime })}`
      : "Blog",
    title: post?.meta.title ?? tm("siteName"),
    footer: tm("siteName"),
  });
}
