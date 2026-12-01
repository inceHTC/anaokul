"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Gerçek <a> bağlantıları: aynı sayfanın diğer dildeki adresine gider
 * (ör. /tr/iletisim ⇄ /en/contact). JS olmadan da çalışır.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("locale");
  const current = useLocale();
  const pathname = usePathname();
  const params = useParams();

  // Dinamik segmentleri ([slug]) koru; locale parametresi next-intl'e ait.
  const { locale: _ignored, ...rest } = params;
  void _ignored;
  const href = { pathname, params: rest } as Parameters<typeof Link>[0]["href"];

  return (
    <nav aria-label={t("label")} className={cn("flex items-center", className)}>
      <ul className="flex rounded-full border border-line p-1 text-sm font-semibold">
        {routing.locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                href={href}
                locale={locale}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                aria-label={active ? undefined : t(`switchTo.${locale}`)}
                className={cn(
                  "inline-flex h-9 min-w-11 items-center justify-center rounded-full px-2.5 transition-colors",
                  active
                    ? "bg-ink text-bg"
                    : "text-ink-muted hover:bg-surface-alt hover:text-ink",
                )}
              >
                {t(locale)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
