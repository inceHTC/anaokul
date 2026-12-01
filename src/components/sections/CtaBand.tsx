import { useTranslations } from "next-intl";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

type CtaCopy = {
  title: string;
  text: string;
  primary: string;
  secondary: string;
};

/** Sayfa sonu çağrısı. Metin verilmezse ana sayfanın "okulu gezin" metni kullanılır. */
export function CtaBand({
  copy,
  program,
}: {
  copy?: CtaCopy;
  /** Verilirse ön kayıt formu bu programla önceden seçili açılır. */
  program?: string;
}) {
  const tc = useTranslations("home.cta");
  const t = (key: keyof CtaCopy) => copy?.[key] ?? tc(key);

  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-teal-500 px-7 py-14 text-ink-900 sm:px-14 sm:py-20">
          {/* Dekor: köşede büyük yarım güneş */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-16 -bottom-24 size-80 text-sun-400 opacity-90 sm:-right-10 sm:size-96"
          >
            <circle cx="100" cy="100" r="62" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="9" strokeLinecap="round">
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i * Math.PI) / 6;
                return (
                  <line
                    key={i}
                    x1={(100 + Math.cos(a) * 76).toFixed(1)}
                    y1={(100 + Math.sin(a) * 76).toFixed(1)}
                    x2={(100 + Math.cos(a) * 94).toFixed(1)}
                    y2={(100 + Math.sin(a) * 94).toFixed(1)}
                  />
                );
              })}
            </g>
          </svg>

          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-3xl leading-tight sm:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-900">
              {t("text")}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={
                  program
                    ? { pathname: "/kayit", query: { program } }
                    : "/kayit"
                }
                variant="primary"
                className="group"
              >
                {t("primary")}
                <Arrow />
              </ButtonLink>
              <ButtonLink
                href="/iletisim"
                variant="secondary"
                className="border-ink-900/35 bg-white/25 hover:border-ink-900/70 hover:bg-white/45"
              >
                {t("secondary")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
