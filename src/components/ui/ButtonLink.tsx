import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "onBand" | "onBandGhost";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary:
    "border-2 border-ink/15 text-ink hover:border-ink/40 hover:bg-surface",
  onBand: "bg-sun-400 text-ink-900 hover:bg-[#f6c562]",
  onBandGhost:
    "border-2 border-band-ink/30 text-band-ink hover:border-band-ink/70",
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      {...props}
      className={cn(
        "btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.975rem] font-semibold",
        variants[variant],
        className,
      )}
    />
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-200 group-hover:translate-x-0.5",
        className,
      )}
    >
      <path
        d="M4 10h11m-4-4 4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
