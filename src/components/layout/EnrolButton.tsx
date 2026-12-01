import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function EnrolButton({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  const t = useTranslations("nav");
  return (
    <Link
      href="/kayit"
      onClick={onClick}
      className={cn(
        "btn-press inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accent-ink hover:bg-accent-hover",
        className,
      )}
    >
      {t("enrol")}
    </Link>
  );
}
