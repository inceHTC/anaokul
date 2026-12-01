import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EnrolButton } from "./EnrolButton";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

/**
 * Yüzen hap biçiminde header. Geniş ekranda logo menünün ortasında,
 * bağlantılar iki yanında; dar ekranda logo solda, menü düğmesi sağda.
 */
export function Header() {
  const t = useTranslations();

  const homeLink = (className: string, sizes: string) => (
    <Link href="/" className="btn-press block shrink-0 rounded-2xl">
      <Logo
        alt={t("common.homeLabel")}
        priority
        sizes={sizes}
        className={className}
      />
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="mx-auto flex h-20 max-w-6xl items-center gap-4 rounded-full bg-surface/95 pr-3 pl-5 shadow-[0_14px_34px_-22px_rgba(43,26,16,0.45)] ring-1 ring-line backdrop-blur-md sm:h-[84px] sm:pr-4 sm:pl-7">
        <div className="xl:hidden">
          {homeLink("h-[60px] sm:h-[68px]", "100px")}
        </div>

        <nav aria-label={t("nav.label")} className="hidden flex-1 xl:block">
          <NavLinks
            middle={homeLink("h-[68px]", "100px")}
            className="flex items-center gap-6 text-[0.95rem] font-semibold"
            itemClassName="py-1 text-ink-muted hover:text-ink aria-[current=page]:text-letter-i"
          />
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-2">
          <LocaleSwitcher className="hidden xl:flex" />
          <EnrolButton className="hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
