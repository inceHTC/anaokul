import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import {
  DoodleAsterisk,
  DoodleRing,
  DoodleSplat,
  DoodleSun,
} from "@/components/illustrations/Doodles";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { letterTone } from "@/lib/letters";
import { cn } from "@/lib/utils";
import enrolSlide from "../../../public/photos/1.png";
import visitSlide from "../../../public/photos/2.png";
import summerSlide from "../../../public/photos/4.png";
import { HeroCarousel, type HeroSlide } from "./HeroCarousel";

const factKeys = ["class", "teachers", "hours"] as const;

/** Hero'da kullanılan galeri fotoğrafları (galeri şeridinde tekrar edilmez). */
export const HERO_PHOTO_SLUGS: string[] = [];

function SlideText({
  eyebrow,
  title,
  lead,
  actions,
  as: Heading,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  actions: React.ReactNode;
  as: "h1" | "h2";
}) {
  return (
    <div data-enter className="flex flex-col items-center">
      <p
        style={{ "--i": 0 } as React.CSSProperties}
        className="eyebrow-script text-brand-700"
      >
        {eyebrow}
      </p>
      <Heading
        style={{ "--i": 1 } as React.CSSProperties}
        className="mt-2 text-[1.85rem] leading-[1.08] font-bold sm:mt-3 sm:text-[2.9rem] lg:text-[3.4rem]"
      >
        {title}
      </Heading>
      <p
        style={{ "--i": 2 } as React.CSSProperties}
        className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:mt-4 sm:text-lg"
      >
        {lead}
      </p>
      <div
        style={{ "--i": 3 } as React.CSSProperties}
        className="mt-5 flex w-full flex-wrap justify-center gap-2.5 sm:mt-6 sm:w-auto sm:gap-3 [&>a]:min-h-11 [&>a]:px-5 [&>a]:text-sm sm:[&>a]:min-h-12 sm:[&>a]:px-6 sm:[&>a]:text-[0.975rem]"
      >
        {actions}
      </div>
    </div>
  );
}

/** Slayt görseli + üzerinde, sol altta görsele uygun slogan. */
function SlideImage({
  src,
  alt,
  slogan,
  priority,
}: {
  src: StaticImageData;
  alt: string;
  slogan: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        placeholder="blur"
        sizes="(min-width: 1152px) 1104px, 100vw"
        className="object-cover"
      />
      {/* Yazı okunsun diye alttan hafif karartma */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
      />
      <p className="slide-slogan absolute right-5 bottom-5 left-5 max-w-[20ch] font-display text-2xl leading-[1.1] font-bold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:right-8 sm:bottom-8 sm:left-8 sm:text-4xl lg:text-5xl">
        {slogan}
      </p>
    </>
  );
}

export function Hero() {
  const t = useTranslations("home.hero");

  const slides: HeroSlide[] = [
    {
      id: "enrol",
      content: (
        <SlideText
          as="h1"
          eyebrow={t("slides.enrol.eyebrow")}
          title={t("slides.enrol.title")}
          lead={t("slides.enrol.lead")}
          actions={
            <>
              <ButtonLink href="/kayit" className="group">
                {t("slides.enrol.primary")}
                <Arrow />
              </ButtonLink>
              <ButtonLink
                href="/programlar"
                variant="secondary"
                className="bg-surface/70"
              >
                {t("slides.enrol.secondary")}
              </ButtonLink>
            </>
          }
        />
      ),
      visual: (
        <SlideImage
          src={enrolSlide}
          alt={t("slides.enrol.imageAlt")}
          slogan={t("slides.enrol.slogan")}
          priority
        />
      ),
    },
    {
      id: "summer",
      content: (
        <SlideText
          as="h2"
          eyebrow={t("slides.summer.eyebrow")}
          title={t("slides.summer.title")}
          lead={t("slides.summer.lead")}
          actions={
            <ButtonLink
              href={{
                pathname: "/programlar/[slug]",
                params: { slug: "yaz-kampi" },
              }}
              className="group"
            >
              {t("slides.summer.primary")}
              <Arrow />
            </ButtonLink>
          }
        />
      ),
      visual: (
        <SlideImage
          src={summerSlide}
          alt={t("slides.summer.imageAlt")}
          slogan={t("slides.summer.slogan")}
        />
      ),
    },
    {
      id: "visit",
      content: (
        <SlideText
          as="h2"
          eyebrow={t("slides.visit.eyebrow")}
          title={t("slides.visit.title")}
          lead={t("slides.visit.lead")}
          actions={
            <ButtonLink href="/iletisim" className="group">
              {t("slides.visit.primary")}
              <Arrow />
            </ButtonLink>
          }
        />
      ),
      visual: (
        <SlideImage
          src={visitSlide}
          alt={t("slides.visit.imageAlt")}
          slogan={t("slides.visit.slogan")}
        />
      ),
    },
  ];

  return (
    <section className="bg-doodles scallop-bottom -mt-24 pt-24">
      <Container className="relative pt-5 pb-12 sm:pt-8 lg:pb-16">
        {/* El çizimi süslemeler */}
        <DoodleSun className="absolute top-14 left-6 hidden w-16 sm:block lg:top-20 lg:left-16" />
        <DoodleAsterisk className="absolute top-10 right-10 hidden w-12 sm:block lg:top-16 lg:right-24" />
        <DoodleSplat className="absolute top-72 left-10 hidden w-12 md:block lg:left-28" />
        <DoodleRing className="absolute top-64 right-6 hidden w-16 md:block lg:right-20" />

        <HeroCarousel
          slides={slides}
          labels={{
            region: t("label"),
            prev: t("controls.prev"),
            next: t("controls.next"),
            pause: t("controls.pause"),
            play: t("controls.play"),
            goTo: t.raw("controls.goTo") as string,
            position: t.raw("controls.position") as string,
          }}
          footer={
            <dl
              aria-label={t("factsLabel")}
              className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-3"
            >
              {factKeys.map((key, i) => (
                // <dl> içinde yalnızca dt/dd çiftleri: ikon dd'nin içinde,
                // mutlak konumlu; değer görsel olarak etiketin üstünde.
                <div
                  key={key}
                  className="relative flex min-h-20 flex-col-reverse justify-center rounded-3xl bg-surface py-4 pr-5 pl-[5.25rem] ring-1 ring-line"
                >
                  <dt className="text-sm leading-snug text-ink-muted">
                    {t(`facts.${key}.label`)}
                  </dt>
                  <dd className="font-display text-2xl font-bold whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1/2 left-5 flex size-12 -translate-y-1/2 items-center justify-center rounded-2xl font-display text-lg font-bold",
                        letterTone(i).solid,
                        letterTone(i).solidInk,
                      )}
                    >
                      {["★", "♥", "☀"][i]}
                    </span>
                    {t(`facts.${key}.value`)}
                  </dd>
                </div>
              ))}
            </dl>
          }
        />
      </Container>
    </section>
  );
}
