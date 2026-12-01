import { cn } from "@/lib/utils";

export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  action,
  className,
}: {
  id: string;
  /** El yazısı üst satır (Caveat) */
  eyebrow?: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="eyebrow-script mb-3 text-brand-700">{eyebrow}</p>
        )}
        <h2
          id={id}
          className="text-3xl leading-tight font-bold sm:text-[2.6rem]"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{intro}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
