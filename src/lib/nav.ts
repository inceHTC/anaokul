import type { StaticPathname } from "@/i18n/routing";

export type NavKey =
  "programs" | "approach" | "team" | "gallery" | "blog" | "contact";

export const mainNav: ReadonlyArray<{ key: NavKey; href: StaticPathname }> = [
  { key: "programs", href: "/programlar" },
  { key: "approach", href: "/egitim-modeli" },
  { key: "team", href: "/kadro" },
  { key: "gallery", href: "/galeri" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/iletisim" },
];

/** Bulunulan sayfa, menü öğesinin kendisi ya da alt sayfası mı? */
export function isActive(current: string, href: StaticPathname) {
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}
