import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import { getPhoto } from "@content/gallery";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { PostMeta } from "@/lib/blog";

export function PostCard({
  post,
  locale,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw",
}: {
  post: PostMeta;
  locale: Locale;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const t = useTranslations("blog");
  const format = useFormatter();
  const cover = getPhoto(post.cover);

  return (
    <Link
      href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-line"
    >
      <div className="photo-zoom relative aspect-[16/10] overflow-hidden bg-surface-alt">
        <Image
          src={cover.image}
          alt=""
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <div
        className="flex flex-1 flex-col p-6 sm:p-7"
        lang={post.contentLocale !== locale ? post.contentLocale : undefined}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
          <time dateTime={post.publishedAt}>
            {format.dateTime(new Date(`${post.publishedAt}T12:00:00Z`), {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{t("readingTime", { minutes: post.readingTime })}</span>
        </p>
        <Heading className="mt-3 text-[1.4rem] leading-snug">
          <span className="link-draw">{post.title}</span>
        </Heading>
        <p className="mt-3 flex-1 leading-relaxed text-ink-muted">
          {post.excerpt}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-surface-alt px-3 py-1 text-xs font-semibold text-ink-muted"
            >
              {t(`tags.${tag}`)}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
