import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { env } from "@/lib/env";

type Href = Parameters<typeof getPathname>[0]["href"];

/** Yerelleştirilmiş tam URL, ör. https://…/en/programs/anaokulu */
export function absoluteUrl(locale: Locale, href: Href): string {
  const path = getPathname({ locale, href });
  return new URL(path, env.NEXT_PUBLIC_SITE_URL).toString();
}

/** canonical + hreflang (tr, en, x-default) */
export function alternatesFor(
  locale: Locale,
  href: Href,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, href);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, href);
  return { canonical: absoluteUrl(locale, href), languages };
}
