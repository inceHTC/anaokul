import type { Metadata } from "next";
import { Caveat, Fredoka, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { routing } from "@/i18n/routing";
import { env } from "@/lib/env";
import "@/styles/globals.css";

const fredoka = Fredoka({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fredoka",
  display: "swap",
});

// El yazısı vurgular (üst satırlar). Caveat, Türkçe harfleri hazır glif olarak içerir.
const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
  // Yalnızca dekoratif üst satırlarda; ilk çizimle yarışmasın diye ön yükleme yok.
  preload: false,
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

// Tarayıcıya yalnızca istemci bileşenlerinin kullandığı çeviriler gider
// (menü, dil seçici, formlar, galeri, blog listesi); geri kalanı sunucuda kalır.
const CLIENT_NAMESPACES = [
  "nav",
  "locale",
  "forms",
  "enrolPage",
  "contactPage",
  "gallery",
  "galleryPage",
  "blog",
  "blogPage",
] as const;

function pick<T extends Record<string, unknown>>(
  obj: T,
  keys: readonly string[],
) {
  return Object.fromEntries(
    keys.filter((k) => k in obj).map((k) => [k, obj[k]]),
  );
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: { default: t("defaultTitle"), template: t("titleTemplate") },
    description: t("description"),
    applicationName: t("siteName"),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: locale === "tr" ? "tr_TR" : "en_GB",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport = {
  themeColor: "#fbf7f1",
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("common");
  const clientMessages = pick(await getMessages(), CLIENT_NAMESPACES);

  return (
    <html
      lang={locale}
      className={`${fredoka.variable} ${caveat.variable} ${inter.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider messages={clientMessages}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-semibold focus:text-bg"
          >
            {t("skipToContent")}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
