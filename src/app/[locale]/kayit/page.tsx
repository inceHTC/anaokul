import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { EnrollmentForm } from "@/components/forms/EnrollmentForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/kayit">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "enrolPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor(locale, "/kayit"),
  };
}

const asideSteps = ["call", "visit", "meet"] as const;

export default function EnrolPage({ params }: Props) {
  const { locale } = use(params) as { locale: Locale };
  setRequestLocale(locale);
  const t = useTranslations("enrolPage");

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: t("eyebrow") }]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />
      <Container className="grid gap-8 pb-20 sm:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <EnrollmentForm />
        </div>
        <aside aria-labelledby="next-title" className="lg:col-span-4">
          <div className="rounded-[1.75rem] bg-sky-100 p-7 lg:sticky lg:top-28">
            <h2 id="next-title" className="text-2xl text-ink-900">
              {t("asideTitle")}
            </h2>
            <ol className="mt-6 space-y-5">
              {asideSteps.map((key, i) => (
                <li key={key} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white font-display font-semibold text-ink-900"
                  >
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-ink-900">
                    {t(`asideSteps.${key}`)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}
