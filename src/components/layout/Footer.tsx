import { useTranslations } from "next-intl";
import { galleryPhotos } from "@content/gallery";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/lib/nav";
import { HomeTopLink } from "./HomeTopLink";
import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line bg-surface-alt">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <HomeTopLink>
            <Logo alt={t("common.homeLabel")} sizes="192px" className="h-32" />
          </HomeTopLink>
          <p className="mt-4 max-w-xs text-ink-muted">{t("footer.tagline")}</p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-base">{t("footer.visitTitle")}</h2>
          <address className="mt-3 text-ink-muted not-italic">
            {t("footer.address")}
          </address>
          <h2 className="mt-6 text-base">{t("footer.hoursTitle")}</h2>
          <p className="mt-3 text-ink-muted">
            {t("footer.hours")}
            <br />
            {t("footer.hoursNote")}
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-base">{t("footer.contactTitle")}</h2>
          <ul className="mt-1 text-ink-muted">
            <li>
              <a
                href={`mailto:${t("footer.email")}`}
                className="link-draw inline-flex min-h-11 items-center hover:text-ink"
              >
                {t("footer.email")}
              </a>
            </li>
            <li className="py-2">{t("footer.phone")}</li>
          </ul>
        </div>

        <nav aria-labelledby="footer-pages" className="md:col-span-2">
          <h2 id="footer-pages" className="text-base">
            {t("footer.sitemapTitle")}
          </h2>
          <ul className="mt-1 text-ink-muted">
            {mainNav.map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={href}
                  className="link-draw inline-flex min-h-11 items-center hover:text-ink"
                >
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-muted sm:px-6 md:flex-row md:justify-between">
          <p>{t("footer.copyright", { year })}</p>
          <p className="max-w-xl md:text-right">{t("footer.demoNote")}</p>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-6 text-xs leading-relaxed text-ink-muted sm:px-6">
          {t("footer.photoCredits")}{" "}
          {galleryPhotos.map((p, i) => (
            <span key={p.slug}>
              <a
                href={p.credit.page}
                className="underline decoration-line underline-offset-2 hover:text-ink"
              >
                {p.credit.author}
              </a>{" "}
              (
              <a
                href={p.credit.licenceUrl}
                className="underline decoration-line underline-offset-2 hover:text-ink"
              >
                {p.credit.licence}
              </a>
              ){i < galleryPhotos.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
