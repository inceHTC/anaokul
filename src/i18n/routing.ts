import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "always",
  // Klasör adları Türkçe; İngilizce URL'ler burada eşlenir.
  pathnames: {
    "/": "/",
    "/programlar": { tr: "/programlar", en: "/programs" },
    "/programlar/[slug]": { tr: "/programlar/[slug]", en: "/programs/[slug]" },
    "/egitim-modeli": { tr: "/egitim-modeli", en: "/approach" },
    "/kadro": { tr: "/kadro", en: "/team" },
    "/galeri": { tr: "/galeri", en: "/gallery" },
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/kayit": { tr: "/kayit", en: "/enrolment" },
    "/iletisim": { tr: "/iletisim", en: "/contact" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
/** Parametre gerektirmeyen (dinamik segmenti olmayan) yollar. */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}`>;
