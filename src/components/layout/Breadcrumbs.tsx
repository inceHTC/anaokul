import { useTranslations } from "next-intl";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

type Href = React.ComponentProps<typeof Link>["href"];
export type Crumb = { label: string; href?: Href };

/** Görünür breadcrumb + BreadcrumbList JSON-LD. Son öğe bulunulan sayfadır. */
export function Breadcrumbs({
  items,
  locale,
}: {
  items: Crumb[];
  locale: Locale;
}) {
  const t = useTranslations("breadcrumb");
  const all: Crumb[] = [{ label: t("home"), href: "/" }, ...items];

  return (
    <>
      <nav aria-label={t("label")}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
          {all.map((crumb, i) => {
            const last = i === all.length - 1;
            return (
              <li key={crumb.label} className="flex items-center gap-2">
                {crumb.href && !last ? (
                  <Link href={crumb.href} className="link-draw hover:text-ink">
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={last ? "page" : undefined}
                    className="text-ink"
                  >
                    {crumb.label}
                  </span>
                )}
                {!last && (
                  <svg
                    viewBox="0 0 8 12"
                    aria-hidden="true"
                    className="h-2.5 w-2 text-ink/30"
                  >
                    <path
                      d="m1.5 1 5 5-5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.label,
            ...(crumb.href
              ? {
                  item: absoluteUrl(
                    locale,
                    crumb.href as Parameters<typeof absoluteUrl>[1],
                  ),
                }
              : {}),
          })),
        }}
      />
    </>
  );
}
