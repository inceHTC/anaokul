import { useTranslations } from "next-intl";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { letterTone } from "@/lib/letters";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";

const steps = ["wonder", "question", "explore", "share"] as const;

export function Methodology() {
  const t = useTranslations("home.method");

  return (
    <section aria-labelledby="method-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="method-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Adımları birleştiren kesik çizgi (yalnızca geniş ekranda) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[12%] left-[12%] hidden h-4 md:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 4"
          >
            <path
              d="M0 2C20 0 30 4 50 2S80 0 100 2"
              fill="none"
              stroke="var(--line)"
              strokeWidth="0.6"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: 2 }}
            />
          </svg>

          {steps.map((key, i) => (
            <li
              key={key}
              className="step-reveal relative flex gap-5 md:flex-col md:gap-0"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold ring-8 ring-bg",
                  letterTone(i).solid,
                  letterTone(i).solidInk,
                )}
              >
                {i + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="text-2xl">{t(`steps.${key}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">
                  {t(`steps.${key}.text`)}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-6 rounded-[1.75rem] bg-band p-7 text-band-ink sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-2xl">{t("languageTitle")}</h3>
            <p className="mt-2 leading-relaxed text-band-muted">
              {t("language")}
            </p>
          </div>
          <ButtonLink
            href="/egitim-modeli"
            variant="onBand"
            className="group shrink-0"
          >
            {t("more")}
            <Arrow />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
