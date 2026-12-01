import { useTranslations } from "next-intl";
import { programs } from "@content/programs";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Locale } from "@/i18n/routing";

export function ProgramGrid({ locale }: { locale: Locale }) {
  const t = useTranslations("home.programs");

  return (
    <section
      aria-labelledby="programs-title"
      className="bg-doodles scallop-top scallop-bottom py-20 sm:py-28"
    >
      <Container>
        <SectionHeader
          id="programs-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
          action={
            <ButtonLink
              href="/programlar"
              variant="secondary"
              className="group"
            >
              {t("all")}
              <Arrow />
            </ButtonLink>
          }
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {programs.map((program) => (
            <li key={program.slug}>
              <ProgramCard program={program} locale={locale} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
