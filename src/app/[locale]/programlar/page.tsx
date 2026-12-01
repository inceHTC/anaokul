import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { programs } from "@content/programs";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatAgeRange } from "@/lib/age";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/programlar">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "programsPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/programlar"),
  };
}

const rows = [
  "age",
  "hours",
  "group",
  "teachers",
  "english",
  "meals",
  "start",
] as const;

export default function ProgramsPage({
  params,
}: PageProps<"/[locale]/programlar">) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("programsPage");

  const cell = (row: (typeof rows)[number], i: number): string => {
    const p = programs[i];
    switch (row) {
      case "age":
        return formatAgeRange(p.ageRange, locale);
      case "english":
      case "meals":
        return p.compare[row][locale];
      default:
        return p.facts[row][locale];
    }
  };

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />

      <Container>
        <ul className="grid gap-5 md:grid-cols-3">
          {programs.map((program) => (
            <li key={program.slug}>
              <ProgramCard
                program={program}
                locale={locale}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="compare-title" className="pt-20 sm:pt-28">
        <Container>
          <SectionHeader
            id="compare-title"
            title={t("compareTitle")}
            intro={t("compareIntro")}
          />

          <div
            role="region"
            aria-labelledby="compare-title"
            tabIndex={0}
            className="mt-10 overflow-x-auto rounded-[1.75rem] bg-surface ring-1 ring-line"
          >
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">{t("compareCaption")}</caption>
              <thead>
                <tr className="border-b border-line">
                  <td className="w-44 p-5 sm:p-6" />
                  {programs.map((p) => (
                    <th
                      key={p.slug}
                      scope="col"
                      className="p-5 align-bottom sm:p-6"
                    >
                      <Link
                        href={{
                          pathname: "/programlar/[slug]",
                          params: { slug: p.slug },
                        }}
                        className="link-draw font-display text-xl font-semibold"
                      >
                        {p.title[locale]}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row}
                    className="border-b border-line last:border-0 even:bg-surface-alt/50"
                  >
                    <th
                      scope="row"
                      className="p-5 text-sm font-semibold text-ink-muted sm:px-6"
                    >
                      {t(`rows.${row}`)}
                    </th>
                    {programs.map((p, i) => (
                      <td key={p.slug} className="p-5 leading-snug sm:px-6">
                        {cell(row, i)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
