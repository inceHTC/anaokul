import { DoodleAsterisk, DoodleSun } from "@/components/illustrations/Doodles";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * İç sayfaların üst bandı: desenli krem zemin, ortalı breadcrumb + el yazısı
 * üst satır + h1 + giriş, alt kenarı dalgalı. Bant, yüzen header'ın arkasına
 * uzanır. `aside` (fotoğraf, bilgi kutuları) bandın hemen altında yer alır.
 */
export function PageHeader({
  locale,
  crumbs,
  eyebrow,
  title,
  intro,
  aside,
  className,
}: {
  locale: Locale;
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: string;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <>
      <header
        className={cn("bg-doodles scallop-bottom -mt-24 pt-24", className)}
      >
        <Container className="relative pt-10 pb-16 text-center sm:pt-14 sm:pb-20">
          <DoodleSun className="absolute top-8 left-2 hidden w-14 sm:block lg:left-10" />
          <DoodleAsterisk className="absolute right-4 bottom-10 hidden w-10 sm:block lg:right-14" />

          <div className="flex justify-center">
            <Breadcrumbs items={crumbs} locale={locale} />
          </div>
          <div className="mx-auto mt-8 max-w-3xl" data-enter>
            {eyebrow && (
              <p className="eyebrow-script text-brand-700">{eyebrow}</p>
            )}
            <h1
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-3 text-4xl leading-[1.08] font-bold sm:text-[3.6rem]"
            >
              {title}
            </h1>
            {intro && (
              <p
                style={{ "--i": 2 } as React.CSSProperties}
                className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl"
              >
                {intro}
              </p>
            )}
          </div>
        </Container>
      </header>
      {aside ? (
        <Container className="pt-14 pb-14 sm:pt-16 sm:pb-16">
          <div className="mx-auto max-w-4xl">{aside}</div>
        </Container>
      ) : (
        <div className="h-14 sm:h-20" />
      )}
    </>
  );
}
