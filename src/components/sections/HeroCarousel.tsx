"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Her slaytın ekranda kalma süresi (otomatik geçiş).
const DURATION_MS = 3000;

export type HeroSlide = {
  id: string;
  /** Metin tarafı (başlık, açıklama, butonlar) */
  content: React.ReactNode;
  /** Görsel tarafı (illüstrasyon ya da fotoğraf) */
  visual: React.ReactNode;
};

type Labels = {
  region: string;
  prev: string;
  next: string;
  pause: string;
  play: string;
  /** "{n}. slayta git" gibi; {n} yerine numara konur */
  goTo: string;
  /** "{n} / {total}" */
  position: string;
};

function fill(template: string, values: Record<string, number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    String(values[k] ?? ""),
  );
}

/**
 * Erişilebilir hero slaytı (WAI-ARIA carousel deseni):
 * - etkin olmayan slaytlar `inert` ile odak ve ekran okuyucu dışı,
 * - otomatik geçiş üzerine gelince / odak içerideyken durur,
 * - durdur/başlat düğmesi, ok tuşları, `prefers-reduced-motion` ile hiç başlamaz.
 */
export function HeroCarousel({
  slides,
  labels,
  footer,
}: {
  slides: HeroSlide[];
  labels: Labels;
  footer?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const total = slides.length;

  // Parmakla kaydırma: yön ilk 10 px'de kilitlenir (yatay → slayt, dikey → sayfa).
  const [dragX, setDragX] = useState(0);
  const [touching, setTouching] = useState(false);
  const touchRef = useRef<{ x: number; y: number; axis: "x" | "y" | null }>({
    x: 0,
    y: 0,
    axis: null,
  });

  const playing =
    !userPaused && !hovered && !focusWithin && !reducedMotion && !touching;

  // Kayma yönü: ileri (1) ya da geri (-1); CSS --dir ile okunur.
  const [direction, setDirection] = useState<1 | -1>(1);

  const go = useCallback(
    (next: number) => {
      setDirection(next < index ? -1 : 1);
      setIndex(((next % total) + total) % total);
    },
    [total, index],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => go(index + 1), DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, go]);

  const SWIPE_THRESHOLD = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, axis: null };
    setTouching(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    const dx = t.clientX - touchRef.current.x;
    const dy = t.clientY - touchRef.current.y;
    if (touchRef.current.axis === null && Math.hypot(dx, dy) > 10) {
      touchRef.current.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (touchRef.current.axis === "x") setDragX(dx);
  };

  const onTouchEnd = () => {
    if (touchRef.current.axis === "x" && Math.abs(dragX) > SWIPE_THRESHOLD) {
      go(index + (dragX < 0 ? 1 : -1));
    }
    touchRef.current.axis = null;
    setDragX(0);
    setTouching(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) {
          setFocusWithin(false);
        }
      }}
      className="relative"
    >
      <div
        aria-live={playing ? "off" : "polite"}
        // touch-pan-y: dikey kaydırma tarayıcıda kalır, yatay hareket slayta gelir.
        className="grid touch-pan-y"
        data-dragging={dragX !== 0}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        style={
          {
            "--dir": direction,
            "--duration": `${DURATION_MS}ms`,
            "--drag": `${dragX}px`,
          } as React.CSSProperties
        }
      >
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={fill(labels.position, { n: i + 1, total })}
              data-active={active}
              inert={!active}
              className="slide col-start-1 row-start-1 flex flex-col"
            >
              {/* Metin: ortalı; yükseklik sabit, böylece görseller aynı hizada */}
              <div className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-2 text-center">
                {slide.content}
              </div>
              {/* Görsel: sade, yuvarlak köşeli çerçeve. Oran masaüstünde
                  slayt görselleriyle aynı (8:3), mobilde daha az kırpılsın diye 16:10. */}
              <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[2rem] bg-surface-alt shadow-[0_28px_50px_-30px_rgba(43,26,16,0.55)] ring-1 ring-ink/5 sm:mt-6 sm:aspect-[2/1] lg:aspect-[8/3] lg:rounded-[2.5rem]">
                <div className="slide-visual absolute inset-0">
                  {slide.visual}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Kumandalar */}
      <div
        className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={labels.prev}
            className="btn-press inline-flex size-11 items-center justify-center rounded-full border-2 border-ink/15 hover:border-ink/40"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <path
                d="M12 4 6 10l6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={labels.next}
            className="btn-press inline-flex size-11 items-center justify-center rounded-full border-2 border-ink/15 hover:border-ink/40"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <path
                d="m8 4 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? labels.play : labels.pause}
              className="btn-press inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-alt"
            >
              {userPaused ? (
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                  <path d="M6 4v12l10-6Z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                  <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />
                </svg>
              )}
            </button>
          )}
        </div>

        <ol className="flex items-center gap-1">
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <li key={slide.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={fill(labels.goTo, { n: i + 1 })}
                  aria-current={active ? "true" : undefined}
                  className="group flex h-11 items-center px-1.5"
                >
                  <span
                    className={cn(
                      "relative block h-1.5 overflow-hidden rounded-full bg-ink/15 transition-[width] duration-300",
                      active ? "w-14" : "w-6 group-hover:bg-ink/30",
                    )}
                  >
                    {active && (
                      <span
                        // Anahtar, her slaytta çubuğu baştan başlatır.
                        key={`${index}-${playing}`}
                        data-paused={!playing}
                        style={
                          {
                            "--duration": `${DURATION_MS}ms`,
                          } as React.CSSProperties
                        }
                        className={cn(
                          "absolute inset-0 rounded-full bg-accent",
                          playing ? "progress-bar" : "",
                        )}
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      {footer && <div className="mt-10">{footer}</div>}
    </section>
  );
}
