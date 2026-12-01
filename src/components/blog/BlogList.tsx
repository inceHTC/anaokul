"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { PostCard } from "./PostCard";

const PAGE_SIZE = 4;

/**
 * Etiket filtresi + sayfalama. Durum URL'de tutulur (?tag=…&page=…), böylece
 * bağlantı paylaşılabilir ve geri tuşu çalışır; ilk sayfa sunucuda hazır gelir.
 */
export function BlogList({
  posts,
  tags,
}: {
  posts: PostMeta[];
  tags: string[];
}) {
  const t = useTranslations("blogPage");
  const tt = useTranslations("blog.tags");
  const locale = useLocale() as Locale;
  const [tag, setTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  // URL → durum (ilk yükleme ve geri/ileri)
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      const urlTag = params.get("tag");
      const urlPage = Number(params.get("page") ?? "1");
      setTag(urlTag && tags.includes(urlTag) ? urlTag : null);
      setPage(Number.isInteger(urlPage) && urlPage > 0 ? urlPage : 1);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [tags]);

  const filtered = useMemo(
    () => (tag ? posts.filter((p) => p.tags.includes(tag)) : posts),
    [posts, tag],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice(
    (current - 1) * PAGE_SIZE,
    current * PAGE_SIZE,
  );

  const update = (nextTag: string | null, nextPage: number, scroll = false) => {
    setTag(nextTag);
    setPage(nextPage);
    const params = new URLSearchParams();
    if (nextTag) params.set("tag", nextTag);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}`,
    );
    if (scroll) listRef.current?.scrollIntoView({ block: "start" });
  };

  const chip = (active: boolean) =>
    cn(
      "btn-press inline-flex min-h-11 items-center rounded-full px-5 text-[0.95rem] font-semibold",
      active
        ? "bg-ink text-bg"
        : "bg-surface text-ink ring-1 ring-line hover:ring-ink/30",
    );

  return (
    <div ref={listRef} className="scroll-mt-28">
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={tag === null}
          onClick={() => update(null, 1)}
          className={chip(tag === null)}
        >
          {t("all")}
        </button>
        {tags.map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={tag === x}
            onClick={() => update(x, 1)}
            className={chip(tag === x)}
          >
            {tt(x)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-lg text-ink-muted">{t("empty")}</p>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {visible.map((post) => (
            <li key={post.slug}>
              <PostCard
                post={post}
                locale={locale}
                headingLevel="h2"
                sizes="(min-width: 1152px) 552px, (min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      )}

      {pageCount > 1 && (
        <nav
          aria-label={t("pagination.label")}
          className="mt-12 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => update(tag, current - 1, true)}
            disabled={current === 1}
            aria-label={t("pagination.prev")}
            className="btn-press inline-flex size-11 items-center justify-center rounded-full ring-1 ring-line hover:ring-ink/30 disabled:pointer-events-none disabled:opacity-35"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <path
                d="M12 4 6 10l6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => update(tag, n, true)}
              aria-label={t("pagination.page", { n })}
              aria-current={n === current ? "page" : undefined}
              className={cn(
                "btn-press inline-flex size-11 items-center justify-center rounded-full font-semibold tabular-nums",
                n === current
                  ? "bg-ink text-bg"
                  : "ring-1 ring-line hover:ring-ink/30",
              )}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => update(tag, current + 1, true)}
            disabled={current === pageCount}
            aria-label={t("pagination.next")}
            className="btn-press inline-flex size-11 items-center justify-center rounded-full ring-1 ring-line hover:ring-ink/30 disabled:pointer-events-none disabled:opacity-35"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <path
                d="m8 4 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </nav>
      )}
    </div>
  );
}
