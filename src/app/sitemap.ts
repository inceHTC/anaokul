import type { MetadataRoute } from "next";
import { programs } from "@content/programs";
import { routing, type AppPathname } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

type Href = Parameters<typeof absoluteUrl>[1];

const staticPaths: AppPathname[] = [
  "/",
  "/programlar",
  "/egitim-modeli",
  "/kadro",
  "/galeri",
  "/blog",
  "/kayit",
  "/iletisim",
];

/** Her sayfa için her dilde bir giriş + hreflang alternatifleri. */
function entries(href: Href, lastModified?: string): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(l, href)]),
  );
  return routing.locales.map((locale) => ({
    url: absoluteUrl(locale, href),
    lastModified,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts(routing.defaultLocale);

  return [
    ...staticPaths.flatMap((p) => entries(p as Href)),
    ...programs.flatMap((p) =>
      entries({ pathname: "/programlar/[slug]", params: { slug: p.slug } }),
    ),
    ...posts.flatMap((p) =>
      entries(
        { pathname: "/blog/[slug]", params: { slug: p.slug } },
        p.updatedAt ?? p.publishedAt,
      ),
    ),
  ];
}
