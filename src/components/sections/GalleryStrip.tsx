import Image from "next/image";
import { useTranslations } from "next-intl";
import { galleryPhotos } from "@content/gallery";
import { GalleryScroller } from "@/components/gallery/GalleryScroller";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Locale } from "@/i18n/routing";
import { HERO_PHOTO_SLUGS } from "./Hero";

// Hero'da kullanılan kareler burada tekrar edilmez.
const HERO_SLUGS = new Set(HERO_PHOTO_SLUGS);

export function GalleryStrip({ locale }: { locale: Locale }) {
  const t = useTranslations("home.gallery");
  const tc = useTranslations("gallery.categories");
  const photos = galleryPhotos.filter((p) => !HERO_SLUGS.has(p.slug));

  return (
    <section
      aria-labelledby="gallery-title"
      className="overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <SectionHeader
          id="gallery-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
          action={
            <ButtonLink href="/galeri" variant="secondary" className="group">
              {t("all")}
              <Arrow />
            </ButtonLink>
          }
        />

        <div className="mt-10">
          <GalleryScroller
            label={t("label")}
            prevLabel={t("prev")}
            nextLabel={t("next")}
          >
            {photos.map((photo) => {
              const portrait = photo.image.height > photo.image.width;
              return (
                <li
                  key={photo.slug}
                  className={`photo-zoom relative h-72 shrink-0 overflow-hidden rounded-[1.5rem] bg-surface-alt sm:h-96 ${
                    portrait ? "w-56 sm:w-72" : "w-[19rem] sm:w-[34rem]"
                  }`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt[locale]}
                    fill
                    placeholder="blur"
                    sizes={
                      portrait
                        ? "(min-width: 640px) 288px, 224px"
                        : "(min-width: 640px) 544px, 304px"
                    }
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink-900 backdrop-blur-sm">
                    {tc(photo.category)}
                  </span>
                </li>
              );
            })}
          </GalleryScroller>
        </div>
      </Container>
    </section>
  );
}
