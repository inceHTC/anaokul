"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { isActive, mainNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function NavLinks({
  className,
  itemClassName,
  onNavigate,
  middle,
  splitAfter = 3,
}: {
  className?: string;
  itemClassName?: string;
  onNavigate?: () => void;
  /** Verilirse listenin ortasına (splitAfter'dan sonra) eklenir, ör. logo. */
  middle?: React.ReactNode;
  splitAfter?: number;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <ul className={className}>
      {mainNav.map(({ key, href }, i) => (
        <Fragment key={key}>
          {middle && i === splitAfter && <li className="mx-auto">{middle}</li>}
          <li>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive(pathname, href) ? "page" : undefined}
              className={cn("link-draw", itemClassName)}
            >
              {t(key)}
            </Link>
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
