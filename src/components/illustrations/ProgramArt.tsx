import type { ProgramIllustration } from "@content/programs";

const stroke = {
  stroke: "var(--ink-900)",
  strokeWidth: 3,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/** Program kartları için küçük, düz renkli çizimler. Dekoratif. */
export function ProgramArt({
  kind,
  className,
}: {
  kind: ProgramIllustration;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 140"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {kind === "blocks" && (
        <g {...stroke}>
          <rect
            x="44"
            y="78"
            width="44"
            height="44"
            rx="8"
            fill="var(--brand-300)"
          />
          <rect
            x="92"
            y="78"
            width="44"
            height="44"
            rx="8"
            fill="var(--sky-300)"
          />
          <rect
            x="68"
            y="30"
            width="44"
            height="44"
            rx="8"
            fill="var(--sun-400)"
            transform="rotate(-8 90 52)"
          />
          <path
            d="M58 92h16M66 100v14M106 92l16 16M122 92l-16 16"
            strokeWidth="2.6"
          />
          <circle
            cx="90"
            cy="52"
            r="8"
            fill="none"
            strokeWidth="2.6"
            transform="rotate(-8 90 52)"
          />
        </g>
      )}

      {kind === "magnifier" && (
        <g {...stroke}>
          <path
            d="M58 108c-6-34 14-62 46-70 4 32-14 64-46 70Z"
            fill="var(--brand-300)"
          />
          <path d="M58 108c12-20 24-36 40-58" fill="none" strokeWidth="2.4" />
          <circle
            cx="116"
            cy="62"
            r="30"
            fill="var(--sky-100)"
            fillOpacity="0.7"
          />
          <path d="M138 84l26 26" strokeWidth="9" />
          <path
            d="M104 50a16 16 0 0 1 14-6"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
          />
        </g>
      )}

      {kind === "summer" && (
        <g {...stroke}>
          <circle cx="128" cy="50" r="22" fill="var(--sun-400)" />
          <path
            d="M128 16v-6M128 90v-6M94 50h-6M168 50h-6M104 26l-4-4M156 78l-4-4M104 74l-4 4M156 22l-4 4"
            strokeWidth="3"
          />
          <path
            d="M30 98c14-10 28-10 42 0s28 10 42 0 28-10 42 0 18 8 26 4"
            fill="none"
            stroke="var(--navy-700)"
          />
          <path
            d="M30 118c14-10 28-10 42 0s28 10 42 0 28-10 42 0 18 8 26 4"
            fill="none"
            stroke="var(--sky-300)"
            strokeWidth="4"
          />
          <path d="M56 84 70 46l14 38Z" fill="var(--brand-300)" />
        </g>
      )}
    </svg>
  );
}
