import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { getPhoto } from "@content/gallery";
import { getProgram, programs } from "@content/programs";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import type { Locale } from "@/i18n/routing";
import { formatAgeRange } from "@/lib/age";
import { alternatesFor } from "@/lib/seo";

type Props = PageProps<"/[locale]/programlar/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const program = getProgram(slug);
  if (!program) return {};
  return {
    title: `${program.title[locale]} (${formatAgeRange(program.ageRange, locale)})`,
    description: program.summary[locale],
    alternates: alternatesFor(locale, {
      pathname: "/programlar/[slug]",
      params: { slug },
    }),
  };
}

const factKeys = ["hours", "group", "teachers", "start"] as const;

export default function ProgramPage({ params }: Props) {
  const { locale, slug } = use(params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const program = getProgram(slug);
  if (!program) notFound();

  const t = useTranslations("programsPage");
  const tf = useTranslations("programsPage.detail");
  const title = program.title[locale];
  const photo = getPhoto(program.photo);
  const others = programs.filter((p) => p.slug !== program.slug);
  const faqs = program.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }));

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[
          { label: t("eyebrow"), href: "/programlar" },
          { label: title },
        ]}
        eyebrow={formatAgeRange(program.ageRange, locale)}
        title={title}
        intro={program.intro[locale]}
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

      {/* Özet bilgiler */}
      <Container>
        <dl
          aria-label={tf("factsLabel")}
          className="grid gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5"
        >
          <div className="bg-surface p-6">
            <dt className="text-sm text-ink-muted">{tf("facts.age")}</dt>
            <dd className="mt-1 font-display text-xl font-semibold">
              {formatAgeRange(program.ageRange, locale)}
            </dd>
          </div>
          {factKeys.map((key) => (
            <div key={key} className="bg-surface p-6">
              <dt className="text-sm text-ink-muted">{tf(`facts.${key}`)}</dt>
              <dd className="mt-1 font-display text-xl leading-snug font-semibold">
                {program.facts[key][locale]}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Günlük akış */}
      <section aria-labelledby="schedule-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2
                id="schedule-title"
                className="text-3xl leading-tight sm:text-[2.6rem]"
              >
                {tf("scheduleTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                {tf("scheduleIntro")}
              </p>
            </div>
          </div>
          <ol className="relative lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[2.15rem] w-0.5 bg-line"
            />
            {program.schedule.map((item) => (
              <li
                key={item.time}
                className="relative flex gap-6 pb-8 last:pb-0"
              >
                <time className="relative z-10 flex h-9 w-[4.3rem] shrink-0 items-center justify-center rounded-full bg-sun-100 text-sm font-semibold text-ink-900 tabular-nums ring-4 ring-bg">
                  {item.time}
                </time>
                <div className="pt-1">
                  <h3 className="text-xl">{item.title[locale]}</h3>
                  <p className="mt-1 leading-relaxed text-ink-muted">
                    {item.text[locale]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Kazanımlar */}
      <section
        aria-labelledby="outcomes-title"
        className="bg-surface-alt py-20 sm:py-28"
      >
        <Container>
          <h2
            id="outcomes-title"
            className="max-w-2xl text-3xl leading-tight sm:text-[2.6rem]"
          >
            {tf("outcomesTitle")}
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {program.outcomes.map((o, i) => (
              <li
                key={o.title[locale]}
                className="flex gap-5 rounded-[1.75rem] bg-surface p-7 ring-1 ring-line"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-3xl leading-none font-semibold text-brand-500"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl">{o.title[locale]}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {o.text[locale]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SSS */}
      <section aria-labelledby="faq-title" className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2
            id="faq-title"
            className="text-3xl leading-tight sm:text-[2.6rem] lg:col-span-4"
          >
            {tf("faqTitle")}
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </Container>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      </section>

      <CtaBand
        program={program.slug}
        copy={{
          title: tf("ctaTitle", { program: title }),
          text: tf("ctaText"),
          primary: tf("ctaPrimary"),
          secondary: tf("ctaSecondary"),
        }}
      />

      {/* Diğer programlar */}
      <section aria-labelledby="others-title" className="pb-20 sm:pb-28">
        <Container>
          <h2 id="others-title" className="text-3xl">
            {tf("otherTitle")}
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <ProgramCard program={p} locale={locale} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
