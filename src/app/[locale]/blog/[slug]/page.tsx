import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { getPhoto } from "@content/gallery";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/blog/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Arrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getAllPosts, getPost, relatedPosts } from "@/lib/blog";
import { absoluteUrl, alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/blog/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts(routing.defaultLocale);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const post = await getPost(locale, slug);
  if (!post) return {};
  const href = { pathname: "/blog/[slug]" as const, params: { slug } };
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    alternates: alternatesFor(locale, href),
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.excerpt,
      publishedTime: post.meta.publishedAt,
      modifiedTime: post.meta.updatedAt,
      tags: post.meta.tags,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const post = await getPost(locale, slug);
  if (!post || (post.meta.draft && process.env.NODE_ENV === "production"))
    notFound();

  const t = await getTranslations("post");
  const tb = await getTranslations("blog");
  const tp = await getTranslations("blogPage");
  const format = await getFormatter();
  const { meta, content } = post;
  const cover = getPhoto(meta.cover);
  const related = relatedPosts(await getAllPosts(locale), meta);
  const date = (iso: string) =>
    format.dateTime(new Date(`${iso}T12:00:00Z`), {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const url = absoluteUrl(locale, {
    pathname: "/blog/[slug]",
    params: { slug },
  });

  return (
    <>
      <article lang={meta.isFallback ? meta.contentLocale : undefined}>
        <header className="pt-8 sm:pt-10">
          <Container>
            <Breadcrumbs
              locale={locale}
              items={[
                { label: tp("eyebrow"), href: "/blog" },
                { label: meta.title },
              ]}
            />
          </Container>
          <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-6" data-enter>
            <ul aria-label={t("tagsLabel")} className="flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-sun-100 px-3 py-1 text-sm font-semibold text-ink-900"
                >
                  {tb(`tags.${tag}`)}
                </li>
              ))}
            </ul>
            <h1
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-5 text-4xl leading-[1.1] sm:text-[3.25rem]"
            >
              {meta.title}
            </h1>
            <p
              style={{ "--i": 2 } as React.CSSProperties}
              className="mt-5 text-xl leading-relaxed text-ink-muted"
            >
              {meta.excerpt}
            </p>
            <p
              style={{ "--i": 3 } as React.CSSProperties}
              className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-muted"
            >
              <span>
                {t("published")}:{" "}
                <time dateTime={meta.publishedAt}>
                  {date(meta.publishedAt)}
                </time>
              </span>
              {meta.updatedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t("updated")}:{" "}
                    <time dateTime={meta.updatedAt}>
                      {date(meta.updatedAt)}
                    </time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{tb("readingTime", { minutes: meta.readingTime })}</span>
            </p>
          </div>
          <Container className="mt-10 max-w-5xl">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-surface-alt">
              <Image
                src={cover.image}
                alt={cover.alt[locale]}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 976px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </header>

        <div className="mx-auto max-w-3xl px-4 pt-10 pb-6 sm:px-6">
          {meta.isFallback && (
            <p
              lang={locale}
              className="mb-8 rounded-2xl bg-sky-100 px-5 py-4 text-ink-900"
            >
              {t("fallbackNote")}
            </p>
          )}
          {content}
          <p className="mt-12 border-t border-line pt-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 font-semibold text-link"
            >
              <Arrow className="rotate-180 group-hover:-translate-x-0.5" />
              <span className="link-draw">{t("back")}</span>
            </Link>
          </p>
        </div>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.excerpt,
          datePublished: meta.publishedAt,
          dateModified: meta.updatedAt ?? meta.publishedAt,
          inLanguage: meta.contentLocale,
          keywords: meta.tags.join(", "),
          mainEntityOfPage: url,
          url,
          author: { "@type": "Organization", name: "İlke Anaokulu" },
          publisher: { "@type": "Organization", name: "İlke Anaokulu" },
        }}
      />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pt-14">
          <Container>
            <h2 id="related-title" className="text-3xl">
              {t("relatedTitle")}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} locale={locale} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
