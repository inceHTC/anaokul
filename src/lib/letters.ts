/**
 * Logodaki "i · l · k · e" harflerinin renkleri. Sıralı öğelerde (ilkeler,
 * proje adımları, program kartları) bu sırayla kullanılır; böylece sayfa
 * logoyla aynı dili konuşur.
 *
 * soft: açık zemin · ring: ince renkli çerçeve · text: büyük dekoratif rakam/vurgu · solid + solidInk:
 * dolgu ve üstündeki metin (AA kontrastı kontrol edildi).
 */
export const LETTER_TONES = [
  {
    soft: "bg-purple-50",
    ring: "ring-letter-i/35",
    text: "text-letter-i",
    solid: "bg-letter-i",
    solidInk: "text-white",
  },
  {
    soft: "bg-orange-50",
    ring: "ring-letter-l/45",
    text: "text-letter-l",
    solid: "bg-letter-l",
    solidInk: "text-ink-900",
  },
  {
    soft: "bg-sky-100",
    ring: "ring-letter-k/40",
    text: "text-teal-700",
    solid: "bg-letter-k",
    solidInk: "text-ink-900",
  },
  {
    soft: "bg-brand-50",
    ring: "ring-letter-e/35",
    text: "text-letter-e",
    solid: "bg-brand-700",
    solidInk: "text-white",
  },
] as const;

export function letterTone(index: number) {
  return LETTER_TONES[index % LETTER_TONES.length];
}
