import { cn } from "@/lib/utils";

/*
 * El çizimi havasında küçük süslemeler. Hepsi dekoratiftir (aria-hidden)
 * ve renklerini logodaki harf renklerinden alır.
 */

type Props = { className?: string };

const base = "pointer-events-none select-none";

export function DoodleSun({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn(base, className)}>
      <g
        fill="none"
        stroke="var(--letter-l)"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <circle cx="32" cy="32" r="11" />
        <path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5" />
        <path d="M27 31h.01M37 31h.01M27.5 36c2.6 2.4 6.4 2.4 9 0" />
      </g>
    </svg>
  );
}

export function DoodleAsterisk({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn(base, className)}>
      <g stroke="var(--letter-k)" strokeWidth="9" strokeLinecap="round">
        <path d="M32 8v48M11 20l42 24M11 44l42-24" />
      </g>
    </svg>
  );
}

export function DoodleSplat({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn(base, className)}>
      <path
        d="M32 6l5 13 12-7-3 14 14 3-12 8 9 11-14-1-2 14-9-10-9 10-2-14-14 1 9-11-12-8 14-3-3-14 12 7z"
        fill="var(--letter-i)"
        opacity="0.55"
      />
    </svg>
  );
}

export function DoodleSwirl({ className }: Props) {
  return (
    <svg
      viewBox="0 0 90 110"
      aria-hidden="true"
      className={cn(base, className)}
    >
      <path
        d="M30 12c-14 2-20 18-8 24 14 7 26-12 12-18-12-5-22 18-4 28 20 11 34-6 22-14-12-8-24 16-4 34 8 7 16 12 26 14"
        fill="none"
        stroke="var(--letter-e)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M72 92l12 9-14 3"
        fill="none"
        stroke="var(--letter-e)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleRing({ className }: Props) {
  return (
    <svg viewBox="0 0 80 64" aria-hidden="true" className={cn(base, className)}>
      <g
        fill="none"
        stroke="var(--letter-k)"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <circle cx="40" cy="32" r="15" />
        <path d="M14 40c-10 6-6 12 10 9s34-14 42-24c6-8-2-11-14-6" />
      </g>
    </svg>
  );
}
