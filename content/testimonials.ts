import type { Locale } from "@/i18n/routing";

export type Testimonial = {
  authorInitial: string;
  /** ISO tarih (yyyy-mm) */
  date: string;
  role: Record<Locale, string>;
  text: Record<Locale, string>;
};

// Örnek veri: kurgusal veli notları.
export const testimonials: Testimonial[] = [
  {
    authorInitial: "E. K.",
    date: "2025-10",
    role: { tr: "Anaokulu velisi", en: "Preschool parent" },
    text: {
      tr: "İlk hafta kapıda ikimiz de ağlıyorduk. Üçüncü hafta bana el sallayıp 'Sen git artık anne' dedi. Uyum sürecindeki sabrınızı unutmayacağız.",
      en: "In the first week we were both in tears at the door. By the third week she waved and said, 'You can go now, Mum.' We won't forget how patient you were.",
    },
  },
  {
    authorInitial: "M. A.",
    date: "2025-05",
    role: { tr: "Oyun Grubu velisi", en: "Playgroup parent" },
    text: {
      tr: "Akşam yemeğinde salyangozların nasıl uyuduğunu anlattı. Cuma gelen özetten bunun iki haftalık bir proje olduğunu öğrendik.",
      en: "Over dinner he explained how snails sleep. Friday's summary told us it had been a two-week project.",
    },
  },
  {
    authorInitial: "S. T.",
    date: "2025-08",
    role: { tr: "Yaz Kampı velisi", en: "Summer Camp parent" },
    text: {
      tr: "Oğlumuz yalnızca yaz için gelmişti. Dört haftanın sonunda eylülde de burada olmak istediğini söyledi.",
      en: "Our son only came for the summer. After four weeks he told us he wanted to be here in September too.",
    },
  },
];
