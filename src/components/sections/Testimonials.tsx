import { useFormatter, useTranslations } from "next-intl";
import { testimonials } from "@content/testimonials";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Locale } from "@/i18n/routing";

export function Testimonials({ locale }: { locale: Locale }) {
  const t = useTranslations("home.testimonials");
  const format = useFormatter();
  const [lead, ...rest] = testimonials;

  const date = (iso: string) =>
    format.dateTime(new Date(`${iso}-01T12:00:00Z`), {
      month: "long",
      year: "numeric",
    });

  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-doodles scallop-top scallop-bottom py-20 sm:py-28"
    >
      <Container>
        <SectionHeader
          id="testimonials-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Öne çıkan not: büyük, editoryal */}
          <figure className="flex flex-col justify-between rounded-[1.75rem] bg-surface p-8 ring-1 ring-line sm:p-10 lg:col-span-7">
            <svg
              viewBox="0 0 48 36"
              aria-hidden="true"
              className="h-9 w-12 text-brand-500"
            >
              <path
                d="M0 36V22C0 9 7 2 19 0l2 6c-7 2-10 6-10 12h9v18H0Zm27 0V22C27 9 34 2 46 0l2 6c-7 2-10 6-10 12h9v18H27Z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="mt-6 font-display text-2xl leading-snug font-medium sm:text-[1.9rem]">
              <p>{lead.text[locale]}</p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-full bg-sun-100 font-display font-semibold text-ink-900"
              >
                {lead.authorInitial.replace(/\s/g, "")}
              </span>
              <span>
                <span className="block font-semibold">
                  {lead.authorInitial}
                </span>
                <span className="block text-sm text-ink-muted">
                  {lead.role[locale]} · {date(lead.date)}
                </span>
              </span>
            </figcaption>
          </figure>

          <div className="grid gap-5 lg:col-span-5">
            {rest.map((item) => (
              <figure
                key={item.authorInitial}
                className="flex flex-col rounded-[1.75rem] bg-surface p-7 ring-1 ring-line"
              >
                <blockquote className="leading-relaxed">
                  <p>{item.text[locale]}</p>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-full bg-sky-100 font-display font-semibold text-ink-900"
                  >
                    {item.authorInitial.replace(/\s/g, "")}
                  </span>
                  <span>
                    <span className="block font-semibold">
                      {item.authorInitial}
                    </span>
                    <span className="block text-ink-muted">
                      {item.role[locale]} · {date(item.date)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
