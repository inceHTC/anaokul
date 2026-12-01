import type { Locale } from "@/i18n/routing";

const units = {
  tr: { months: "ay", years: "yaş" },
  en: { months: "months", years: "years" },
} as const;

export type AgeRange = {
  minMonths: number;
  maxMonths: number;
  /** Gösterim birimi. Verilmezse: üst sınır 72 ayı aşan tam yıllar yaşla yazılır. */
  unit?: "months" | "years";
};

/**
 * 24–36 → "24–36 ay"; 36–72 (unit: "years") → "3–6 yaş".
 * Büyük çocuklar için veliler yaşla düşündüğünden, programlar birimi
 * açıkça seçebilir.
 */
export function formatAgeRange(
  { minMonths, maxMonths, unit }: AgeRange,
  locale: Locale,
): string {
  const u = units[locale];
  const wholeYears = minMonths % 12 === 0 && maxMonths % 12 === 0;
  const inYears = unit
    ? unit === "years" && wholeYears
    : maxMonths > 72 && wholeYears;
  if (inYears) return `${minMonths / 12}–${maxMonths / 12} ${u.years}`;
  return `${minMonths}–${maxMonths} ${u.months}`;
}
