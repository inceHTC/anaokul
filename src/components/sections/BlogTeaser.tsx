import { getTranslations } from "next-intl/server";
import { PostCard } from "@/components/blog/PostCard";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Locale } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";

export async function BlogTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations("home.blog");
  const posts = (await getAllPosts(locale)).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="blog-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="blog-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
          action={
            <ButtonLink href="/blog" variant="secondary" className="group">
              {t("all")}
              <Arrow />
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} locale={locale} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
