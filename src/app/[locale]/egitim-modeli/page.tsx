import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { getPhoto } from "@content/gallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { letterTone } from "@/lib/letters";
import { cn } from "@/lib/utils";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/egitim-modeli">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "approachPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/egitim-modeli"),
  };
}

const steps = ["wonder", "question", "explore", "share"] as const;
const languagePoints = ["routine", "play", "project"] as const;
const teacherPoints = ["observe", "prepare", "ask"] as const;
const familyPoints = ["friday", "portfolio", "meeting"] as const;

export default function ApproachPage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("approachPage");
  const photo = getPhoto("sonbahar-yapraklari");

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
        aside={
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-surface-alt sm:aspect-[16/7]">
            <Image
              src={photo.image}
              alt={photo.alt[locale]}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        }
      />

      {/* Neden proje? */}
      <section aria-labelledby="why-title" className="pb-20 sm:pb-28">
        <Container className="grid gap-8 lg:grid-cols-12">
          <h2
            id="why-title"
            className="text-3xl leading-tight sm:text-[2.6rem] lg:col-span-4"
          >
            {t("whyTitle")}
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7 lg:col-start-6">
            <p>{t("whyText.p1")}</p>
            <p>{t("whyText.p2")}</p>
          </div>
        </Container>
      </section>

      {/* Örnek proje: adım adım */}
      <section
        aria-labelledby="case-title"
        className="bg-surface-alt py-20 sm:py-28"
      >
        <Container>
          <div className="max-w-2xl">
            <h2
              id="case-title"
              className="text-3xl leading-tight sm:text-[2.6rem]"
            >
              {t("caseTitle")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              {t("caseIntro")}
            </p>
          </div>

          <ol className="mt-14 space-y-5">
            {steps.map((key, i) => (
              <li
                key={key}
                className="step-reveal grid gap-6 rounded-[1.75rem] bg-surface p-7 ring-1 ring-line sm:p-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex gap-5 lg:col-span-7">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold",
                      letterTone(i).solid,
                      letterTone(i).solidInk,
                    )}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl">{t(`steps.${key}.title`)}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">
                      {t(`steps.${key}.text`)}
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-sun-100 p-6 lg:col-span-5">
                  <p className="text-sm font-semibold tracking-wide text-ink-900 uppercase">
                    {t("caseLabel")}
                  </p>
                  <p className="mt-2 leading-relaxed text-ink-900">
                    {t(`steps.${key}.example`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Dil programı */}
      <section aria-labelledby="language-title" className="py-20 sm:py-28">
        <Container>
          <div className="rounded-[2rem] bg-band p-8 text-band-ink sm:p-14">
            <div className="max-w-2xl">
              <h2
                id="language-title"
                className="text-3xl leading-tight sm:text-[2.6rem]"
              >
                {t("languageTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-band-muted">
                {t("languageText")}
              </p>
            </div>
            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              {languagePoints.map((key) => (
                <li key={key} className="border-t border-band-ink/20 pt-6">
                  <h3 className="text-xl">
                    {t(`languagePoints.${key}.title`)}
                  </h3>
                  <p className="mt-2 leading-relaxed text-band-muted">
                    {t(`languagePoints.${key}.text`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Öğretmen ve aile */}
      <section
        aria-label={`${t("teacherTitle")} · ${t("familyTitle")}`}
        className="pb-4"
      >
        <Container className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[1.75rem] bg-sky-100 p-8 sm:p-10">
            <h2 className="text-3xl text-ink-900">{t("teacherTitle")}</h2>
            <ul className="mt-8 space-y-6">
              {teacherPoints.map((key) => (
                <li key={key}>
                  <h3 className="text-xl text-ink-900">
                    {t(`teacherPoints.${key}.title`)}
                  </h3>
                  <p className="mt-1 leading-relaxed text-ink-600">
                    {t(`teacherPoints.${key}.text`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.75rem] bg-brand-100 p-8 sm:p-10">
            <h2 className="text-3xl text-ink-900">{t("familyTitle")}</h2>
            <p className="mt-3 text-ink-600">{t("familyIntro")}</p>
            <ul className="mt-8 space-y-6">
              {familyPoints.map((key) => (
                <li key={key}>
                  <h3 className="text-xl text-ink-900">
                    {t(`familyPoints.${key}.title`)}
                  </h3>
                  <p className="mt-1 leading-relaxed text-ink-600">
                    {t(`familyPoints.${key}.text`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
