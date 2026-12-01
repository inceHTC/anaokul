/**
 * Native <details>/<summary>: JS olmadan açılır, klavye ve ekran okuyucu
 * desteği tarayıcıdan gelir.
 */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-[1.75rem] bg-surface ring-1 ring-line">
      {items.map((item) => (
        <details
          key={item.q}
          className="group px-6 sm:px-8 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold">
            {item.q}
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-alt transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 16 16" className="size-3.5">
                <path
                  d="M8 2v12M2 8h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <p className="max-w-prose pb-6 leading-relaxed text-ink-muted">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
