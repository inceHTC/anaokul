import { cn } from "@/lib/utils";

/**
 * Raptiyeyle tutturulmuş, pastel boyayla yapılmış gibi bir çocuk çizimi:
 * güneş, ev ve el ele bir aile. Özgün çizim; dekoratif.
 */
export function ChildDrawing({ className }: { className?: string }) {
  const crayon = {
    fill: "none",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 200 170"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", className)}
    >
      <defs>
        <filter id="paper-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="6"
            floodColor="#2b1a10"
            floodOpacity="0.18"
          />
        </filter>
      </defs>
      {/* Kâğıt */}
      <rect
        x="10"
        y="12"
        width="180"
        height="148"
        rx="6"
        fill="#fffdf8"
        filter="url(#paper-shadow)"
      />
      {/* Güneş */}
      <g {...crayon} stroke="var(--sun-400)">
        <circle
          cx="152"
          cy="42"
          r="13"
          fill="var(--sun-400)"
          fillOpacity="0.35"
        />
        <path d="M152 20v-5M152 69v-5M130 42h-5M179 42h-5M137 27l-3-3M170 60l-3-3M137 57l-3 3M170 24l-3 3" />
      </g>
      {/* Ev */}
      <g {...crayon}>
        <path d="M34 84l28-24 28 24" stroke="var(--letter-e)" />
        <path d="M40 82v44h44V82" stroke="var(--letter-l)" />
        <path d="M56 126v-18h12v18" stroke="var(--letter-i)" />
        <path d="M46 92h10v9H46z" stroke="var(--letter-k)" />
      </g>
      {/* Aile: üç çöp adam, el ele */}
      <g {...crayon}>
        <g stroke="var(--letter-i)">
          <circle cx="112" cy="92" r="7" />
          <path d="M112 99v20M112 119l-7 12M112 119l7 12M100 106h24" />
        </g>
        <g stroke="var(--letter-e)">
          <circle cx="140" cy="98" r="6" />
          <path d="M140 104v16M140 120l-6 10M140 120l6 10M124 108h26" />
        </g>
        <g stroke="var(--letter-k)">
          <circle cx="164" cy="104" r="5" />
          <path d="M164 109v13M164 122l-5 8M164 122l5 8M150 112h22" />
        </g>
      </g>
      {/* Zemin çizgisi */}
      <path
        d="M22 134c30-4 60 3 90-1s50 2 70-1"
        {...crayon}
        stroke="var(--wood)"
        strokeOpacity="0.55"
      />
      {/* Raptiye */}
      <circle cx="100" cy="16" r="8" fill="var(--brand-700)" />
      <circle cx="97" cy="13" r="2.5" fill="#fff" fillOpacity="0.7" />
    </svg>
  );
}
