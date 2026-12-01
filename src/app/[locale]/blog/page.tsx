import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogList } from "@/components/blog/BlogList";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/blog">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "blogPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/blog"),
  };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("blogPage");
  const posts = await getAllPosts(locale);
  const tags = [...new Set(posts.flatMap((p) => p.tags))];

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />
      <section aria-label={t("title")} className="pb-20 sm:pb-28">
        <Container>
          <BlogList posts={posts} tags={tags} />
        </Container>
      </section>
    </>
  );
}
