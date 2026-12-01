"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Ana sayfa bağlantısı. Başka sayfadayken ana sayfaya gider (Next en üstten
 * açar); zaten ana sayfadaysa sayfayı yumuşakça en üste kaydırır ve odağı
 * içeriğin başına taşır. Hareket azaltma tercihinde kaydırma anlıktır.
 */
export function HomeTopLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("btn-press inline-block rounded-2xl", className)}
    >
      {children}
    </Link>
  );
}
