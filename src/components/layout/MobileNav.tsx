"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { EnrolButton } from "./EnrolButton";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

/**
 * Native <dialog> + showModal(): odak tuzağı, Escape ile kapanma ve
 * arka planın etkisizleşmesi tarayıcıdan gelir. Kapanınca odak açma
 * düğmesine döner.
 */
export function MobileNav() {
  const t = useTranslations("nav");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const close = () => dialogRef.current?.close();

  // Sayfa değişince menüyü kapat (ör. dil değişimi).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="btn-press inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface-alt xl:hidden"
      >
        <span className="sr-only">{t("openMenu")}</span>
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path
            d="M4 7h16M4 12h11M4 17h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <dialog
        id="mobile-nav"
        ref={dialogRef}
        aria-label={t("label")}
        onClose={() => setOpen(false)}
        className="mobile-nav m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink"
      >
        <div className="mx-auto flex h-full max-w-6xl flex-col px-4 pb-8 sm:px-6">
          <div className="flex h-20 items-center justify-between sm:h-22">
            <Logo alt="" sizes="94px" className="h-16" />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="btn-press inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-alt"
            >
              <span className="sr-only">{t("closeMenu")}</span>
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label={t("label")} className="mt-4 flex-1">
            <NavLinks
              onNavigate={close}
              className="flex flex-col gap-1"
              itemClassName="font-display text-3xl font-semibold leading-[3.25rem] inline-block"
            />
          </nav>

          <div className="flex flex-col gap-4 border-t border-line pt-6">
            <LocaleSwitcher />
            <EnrolButton onClick={close} className="h-12 w-full text-lg" />
          </div>
        </div>
      </dialog>
    </>
  );
}
