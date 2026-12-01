import { useTranslations } from "next-intl";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12">
      <div className="lg:col-span-7" data-enter>
        <p className="font-display text-7xl font-semibold text-brand-500">
          {t("eyebrow")}
        </p>
        <h1
          style={{ "--i": 1 } as React.CSSProperties}
          className="mt-4 text-4xl leading-tight sm:text-5xl"
        >
          {t("title")}
        </h1>
        <p
          style={{ "--i": 2 } as React.CSSProperties}
          className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted"
        >
          {t("text")}
        </p>
        <div
          style={{ "--i": 3 } as React.CSSProperties}
          className="mt-8 flex flex-wrap gap-3"
        >
          <ButtonLink href="/" className="group">
            {t("home")}
            <Arrow />
          </ButtonLink>
          <ButtonLink href="/programlar" variant="secondary">
            {t("programs")}
          </ButtonLink>
          <ButtonLink href="/iletisim" variant="secondary">
            {t("contact")}
          </ButtonLink>
        </div>
      </div>

      {/* Bahçe kapısından kaçan bir kâğıt uçak */}
      <svg
        viewBox="0 0 320 260"
        aria-hidden="true"
        className="w-full max-w-md overflow-hidden rounded-[2rem] lg:col-span-5"
      >
        <rect
          x="0"
          y="0"
          width="320"
          height="260"
          rx="32"
          fill="var(--sky-100)"
        />
        <path
          d="M0 200c60-30 120-20 170-6s110 6 150-10v76H0Z"
          fill="var(--ill-hill-back)"
        />
        <g
          stroke="var(--ink-900)"
          strokeWidth="3"
          strokeLinejoin="round"
          fill="var(--surface)"
        >
          <rect x="40" y="130" width="10" height="90" rx="3" />
          <rect x="120" y="130" width="10" height="90" rx="3" />
          <path d="M50 150h70M50 190h70" />
          <path
            d="M55 150v40M70 150v40M85 150v40M100 150v40M115 150v40"
            strokeWidth="2.4"
          />
        </g>
        <path
          d="M150 150c30-40 70-50 110-60"
          fill="none"
          stroke="var(--ink-900)"
          strokeWidth="2"
          strokeDasharray="4 6"
          opacity="0.5"
        />
        <g className="ill-bob">
          <path
            d="m250 62 46 20-52 18Z"
            fill="var(--sun-400)"
            stroke="var(--ink-900)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="m244 100 8-24 44 6"
            fill="none"
            stroke="var(--ink-900)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </Container>
  );
}
