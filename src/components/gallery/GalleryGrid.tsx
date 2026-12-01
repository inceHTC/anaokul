"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { galleryPhotos, type GalleryCategory } from "@content/gallery";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

type Filter = GalleryCategory | "all";

// Kategori sırası: menüde mevcut fotoğrafı olan kategoriler bu sırayla görünür.
const ORDER: GalleryCategory[] = [
  "art",
  "music",
  "play",
  "kitchen",
  "garden",
  "nature",
];

export function GalleryGrid() {
  const t = useTranslations("galleryPage");
  const tc = useTranslations("gallery.categories");
  const locale = useLocale() as Locale;
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = ORDER.filter((c) =>
    galleryPhotos.some((p) => p.category === c),
  );
  const visible = useMemo(
    () =>
      filter === "all"
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === filter),
    [filter],
  );

  const chip = (active: boolean) =>
    cn(
      "btn-press inline-flex min-h-11 items-center rounded-full px-5 text-[0.95rem] font-semibold",
      active
        ? "bg-ink text-bg"
        : "bg-surface text-ink ring-1 ring-line hover:ring-ink/30",
    );

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
            className={chip(filter === "all")}
          >
            {t("all")}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={chip(filter === c)}
            >
              {tc(c)}
            </button>
          ))}
        </div>
        <p className="text-sm text-ink-muted" aria-live="polite">
          {t("count", { count: visible.length })}
        </p>
      </div>

      <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {visible.map((photo, i) => (
          <li key={photo.slug} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={t("open", { alt: photo.alt[locale] })}
              className="photo-zoom group relative block w-full overflow-hidden rounded-[1.5rem] bg-surface-alt"
            >
              <Image
                src={photo.image}
                alt=""
                placeholder="blur"
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink-900 backdrop-blur-sm">
                {tc(photo.category)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        photos={visible}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </>
  );
}
