import Image from "next/image";
import { useTranslations } from "next-intl";
import { getPhoto } from "@content/gallery";
import { ChildDrawing } from "@/components/illustrations/ChildDrawing";
import { DoodleSwirl } from "@/components/illustrations/Doodles";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/routing";
import { letterTone } from "@/lib/letters";
import { cn } from "@/lib/utils";

const keys = ["play", "questions", "family"] as const;

/** Her ilkenin küçük, beyaz çizgi ikonu (renkli kutunun içinde). */
function PrincipleIcon({ name }: { name: (typeof keys)[number] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      {name === "play" && (
        <g {...common}>
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
          <rect x="8" y="4" width="8" height="8" rx="1.5" />
        </g>
      )}
      {name === "questions" && (
        <g {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5Z" />
          <path d="M10 8a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.5M12 13.2h.01" />
        </g>
      )}
      {name === "family" && (
        <g {...common}>
          <path d="M3 11 12 4l9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M12 17.5s-3-1.9-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.1-3 4-3 4Z" />
        </g>
      )}
    </svg>
  );
}

export function Principles({ locale }: { locale: Locale }) {
  const t = useTranslations("home.principles");
  const photo = getPhoto("kurabiye");

  return (
    <section
      aria-labelledby="principles-title"
      className="relative overflow-hidden pt-20 pb-20 sm:pt-24 sm:pb-28"
    >
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <DoodleSwirl className="absolute -top-4 -left-4 hidden w-16 md:block lg:-left-24" />
          <p className="eyebrow-script text-brand-700">{t("eyebrow")}</p>
          <h2
            id="principles-title"
            className="mt-3 text-3xl leading-tight font-bold sm:text-[2.8rem]"
          >
            {t("title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {t("intro")}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Eğik çerçeveli fotoğraf + raptiyeli çocuk çizimi */}
          <div className="relative mx-auto w-full max-w-lg pt-8 pr-10 lg:col-span-6 lg:max-w-none">
            <div className="relative aspect-[4/3] -rotate-3 overflow-hidden rounded-[1.75rem] border-[10px] border-letter-l bg-surface-alt shadow-[0_24px_40px_-24px_rgba(43,26,16,0.5)]">
              <Image
                src={photo.image}
                alt={photo.alt[locale]}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
            </div>
            <ChildDrawing className="absolute -top-2 right-0 w-40 rotate-6 sm:w-48" />
          </div>

          <ol className="space-y-4 lg:col-span-6">
            {keys.map((key, i) => {
              const tone = letterTone(i);
              return (
                <li
                  key={key}
                  className={cn(
                    tone.soft,
                    "flex gap-5 rounded-[1.5rem] p-6 ring-1 ring-line/60",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-[inset_0_-4px_0_rgba(0,0,0,0.12)]",
                      tone.solid,
                      tone.solidInk,
                    )}
                  >
                    <PrincipleIcon name={key} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">
                      {t(`items.${key}.title`)}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-ink-muted">
                      {t(`items.${key}.text`)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
