"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { GalleryPhoto } from "@content/gallery";
import type { Locale } from "@/i18n/routing";

/**
 * Native <dialog> üzerinde lightbox:
 * - showModal() odağı içeride tutar, Escape ile kapanır ve kapanınca odak
 *   açan düğmeye döner;
 * - ← / → ile fotoğraflar arasında gezilir.
 */
export function Lightbox({
  photos,
  index,
  onIndexChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const t = useTranslations("galleryPage.lightbox");
  const tc = useTranslations("gallery.categories");
  const locale = useLocale() as Locale;
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const total = photos.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const step = (dir: 1 | -1) => {
    if (index === null) return;
    onIndexChange((index + dir + total) % total);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const photo = index !== null ? photos[index] : null;

  const navButton =
    "btn-press inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20";

  return (
    <dialog
      ref={ref}
      aria-label={t("label")}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // Arka plana tıklayınca kapanır.
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-[#11131a]/95 p-0 text-white backdrop:bg-transparent"
    >
      {photo && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p
              className="text-sm text-white/80 tabular-nums"
              aria-live="polite"
            >
              {t("position", { n: (index ?? 0) + 1, total })}
            </p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className={navButton}
              autoFocus
            >
              <span className="sr-only">{t("close")}</span>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center gap-2 px-2 sm:gap-4 sm:px-6">
            <button
              type="button"
              onClick={() => step(-1)}
              className={`${navButton} shrink-0`}
            >
              <span className="sr-only">{t("prev")}</span>
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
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

            <figure className="relative h-full min-w-0 flex-1">
              <Image
                key={photo.slug}
                src={photo.image}
                alt={photo.alt[locale]}
                fill
                sizes="100vw"
                placeholder="blur"
                className="object-contain"
              />
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              className={`${navButton} shrink-0`}
            >
              <span className="sr-only">{t("next")}</span>
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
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
          </div>

          <div className="px-4 py-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold text-sun-400">
                {tc(photo.category)}
              </p>
              <p className="mt-1 text-white/90">{photo.alt[locale]}</p>
              <p className="mt-1 text-xs text-white/70">
                <a
                  href={photo.credit.page}
                  className="underline underline-offset-2 hover:text-white"
                >
                  {t("credit", {
                    author: photo.credit.author,
                    licence: photo.credit.licence,
                  })}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
