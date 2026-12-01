import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { staff } from "@content/staff";
import { StaffAvatar } from "@/components/illustrations/StaffAvatar";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/kadro">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "teamPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/kadro"),
  };
}

const factKeys = ["team", "ratio", "training"] as const;

export default function TeamPage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("teamPage");

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
        aside={
          <dl
            aria-label={t("factsLabel")}
            className="grid gap-4 sm:grid-cols-3"
          >
            {factKeys.map((key) => (
              <div
                key={key}
                className="flex flex-col-reverse rounded-2xl bg-surface px-6 py-5 ring-1 ring-line"
              >
                <dt className="text-ink-muted">{t(`facts.${key}.label`)}</dt>
                <dd className="font-display text-3xl font-semibold">
                  {t(`facts.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <section aria-label={t("listLabel")} className="pb-4">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map((person) => (
              <li
                key={person.slug}
                className="card-lift flex flex-col overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-line"
              >
                <StaffAvatar
                  avatar={person.avatarIllustration}
                  className="aspect-square w-full"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-semibold tracking-wide text-link uppercase">
                    {person.role[locale]}
                  </p>
                  <h2 className="mt-1.5 text-2xl">{person.name}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-muted">
                    {person.bio[locale]}
                  </p>
                  <p className="mt-5 text-sm text-ink-muted">
                    {t("since", { year: person.since })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
