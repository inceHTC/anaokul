import Image from "next/image";
import { useTranslations } from "next-intl";
import { getPhoto } from "@content/gallery";
import { programs, type Program } from "@content/programs";
import { ProgramArt } from "@/components/illustrations/ProgramArt";
import { Arrow } from "@/components/ui/ButtonLink";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatAgeRange } from "@/lib/age";
import { letterTone } from "@/lib/letters";
import { cn } from "@/lib/utils";

/**
 * Program kartı: içe oturan fotoğraf, köşede programın küçük çizimi,
 * programın sırasına göre logodaki harf rengiyle açık zemin ve çerçeve.
 */
export function ProgramCard({
  program,
  locale,
  headingLevel: Heading = "h3",
}: {
  program: Program;
  locale: Locale;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("home.programs");
  const title = program.title[locale];
  const tone = letterTone(programs.findIndex((p) => p.slug === program.slug));
  const image = program.cardImage ?? getPhoto(program.photo).image;

  return (
    <Link
      href={{ pathname: "/programlar/[slug]", params: { slug: program.slug } }}
      className={cn(
        "card-lift group flex h-full flex-col rounded-[1.75rem] p-3 ring-2",
        tone.soft,
        tone.ring,
      )}
    >
      <div className="photo-zoom relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-surface-alt">
        <Image
          src={image}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1152px) 340px, (min-width: 768px) 30vw, 92vw"
          className="object-cover"
        />
        {program.seasonal && (
          <span className="absolute top-3 right-3 rounded-full bg-ink-900 px-3 py-1 text-xs font-semibold text-white">
            {t("seasonal")}
          </span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col px-3 pt-9 pb-4">
        {/* Programın çizimi: fotoğrafın kenarına oturan rozet */}
        <span
          aria-hidden="true"
          className="absolute -top-9 left-3 flex size-[4.5rem] items-center justify-center rounded-full bg-surface shadow-[0_10px_20px_-12px_rgba(43,26,16,0.45)] ring-4 ring-surface"
        >
          <ProgramArt
            kind={program.coverIllustration}
            className="h-12 w-auto"
          />
        </span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Heading className="text-2xl font-bold">{title}</Heading>
          <span className="rounded-full bg-surface px-3 py-1 text-sm font-semibold text-ink">
            {formatAgeRange(program.ageRange, locale)}
          </span>
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-ink-muted">
          {program.summary[locale]}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-link">
          <span className="link-draw">{t("more", { program: title })}</span>
          <Arrow />
        </span>
      </div>
    </Link>
  );
}
