import type { Locale } from "@/i18n/routing";

type L = Record<Locale, string>;

export type Avatar = {
  bg: string;
  skin: string;
  hair: string;
  style: "short" | "bun" | "long" | "curly" | "bob" | "bald";
  glasses?: boolean;
  shirt: string;
};

export type StaffMember = {
  slug: string;
  name: string;
  role: L;
  bio: L;
  since: number;
  avatarIllustration: Avatar;
};

// Örnek veri: kişiler kurgusaldır.
export const staff: StaffMember[] = [
  {
    slug: "zeynep-aydin",
    name: "Zeynep Aydın",
    role: { tr: "Okul müdürü", en: "Head of school" },
    bio: {
      tr: "Okul öncesinde on beş yılını sınıfta geçirdi. Sabahları kapıda çocukları karşılayan ilk kişi hâlâ o.",
      en: "Spent fifteen years in early years classrooms. She is still the first person at the door every morning.",
    },
    since: 2016,
    avatarIllustration: {
      bg: "#fae4d8",
      skin: "#e8b48f",
      hair: "#3b2a22",
      style: "bun",
      glasses: true,
      shirt: "#34446a",
    },
  },
  {
    slug: "elif-kaya",
    name: "Elif Kaya",
    role: { tr: "Anaokulu öğretmeni", en: "Preschool teacher" },
    bio: {
      tr: "Salyangoz projesinin fikir annesi. Sınıfının duvarında her zaman yanıtlanmayı bekleyen bir soru asılı.",
      en: "The one behind the snail project. There is always a question waiting to be answered on her classroom wall.",
    },
    since: 2018,
    avatarIllustration: {
      bg: "#e3effa",
      skin: "#f1c9a5",
      hair: "#8a4b2a",
      style: "long",
      shirt: "#d2643f",
    },
  },
  {
    slug: "hannah-brooks",
    name: "Hannah Brooks",
    role: { tr: "İngilizce öğretmeni", en: "English teacher" },
    bio: {
      tr: "Bristol'den geldi, Türkçesini çocuklardan öğrendi. Şarkı listesi okulun en uzun listesi.",
      en: "Came from Bristol and learned her Turkish from the children. Her song list is the longest in the school.",
    },
    since: 2020,
    avatarIllustration: {
      bg: "#fdf1d6",
      skin: "#f6d3b8",
      hair: "#d9a441",
      style: "bob",
      shirt: "#a9cdee",
    },
  },
  {
    slug: "murat-demir",
    name: "Murat Demir",
    role: { tr: "Oyun Grubu öğretmeni", en: "Playgroup teacher" },
    bio: {
      tr: "Uyum haftalarının sakin sesi. İki yaşındakilerin dilini konuşuyor: kum, su ve bol sabır.",
      en: "The calm voice of settling-in weeks. Fluent in the language of two-year-olds: sand, water and lots of patience.",
    },
    since: 2019,
    avatarIllustration: {
      bg: "#e3effa",
      skin: "#c98e66",
      hair: "#1f1a17",
      style: "short",
      shirt: "#f2b33d",
    },
  },
  {
    slug: "selin-arslan",
    name: "Selin Arslan",
    role: { tr: "Sanat atölyesi", en: "Art studio" },
    bio: {
      tr: "Seramik eğitimi aldı. Atölyede önlük zorunlu, boya lekesi serbest.",
      en: "Trained as a ceramicist. In her studio aprons are compulsory and paint stains are welcome.",
    },
    since: 2021,
    avatarIllustration: {
      bg: "#fae4d8",
      skin: "#e2a77f",
      hair: "#5b2f22",
      style: "curly",
      shirt: "#34446a",
    },
  },
  {
    slug: "deniz-yildiz",
    name: "Deniz Yıldız",
    role: { tr: "Müzik ve hareket", en: "Music and movement" },
    bio: {
      tr: "Konservatuvar mezunu bir perküsyoncu. Ritim tutmayı tencere kapaklarıyla öğretiyor.",
      en: "A conservatoire-trained percussionist who teaches rhythm with saucepan lids.",
    },
    since: 2022,
    avatarIllustration: {
      bg: "#fdf1d6",
      skin: "#d9a07a",
      hair: "#2c2420",
      style: "short",
      glasses: true,
      shirt: "#d2643f",
    },
  },
  {
    slug: "ayse-celik",
    name: "Ayşe Çelik",
    role: { tr: "Mutfak", en: "Kitchen" },
    bio: {
      tr: "Her sabah 06.30'da mutfakta. Haftalık menüyü çocukların oylarıyla son hâline getiriyor.",
      en: "In the kitchen at 6:30 every morning. She finalises the weekly menu with the children's votes.",
    },
    since: 2016,
    avatarIllustration: {
      bg: "#e3effa",
      skin: "#e5b08a",
      hair: "#6b6b6b",
      style: "bun",
      shirt: "#f2b33d",
    },
  },
  {
    slug: "okan-sahin",
    name: "Okan Şahin",
    role: { tr: "Çocuk gelişimi uzmanı", en: "Child development specialist" },
    bio: {
      tr: "Aile görüşmelerinin ve gelişim dosyalarının arkasındaki isim. Haftada iki gün sınıflarda gözlem yapıyor.",
      en: "The person behind family meetings and development folders. Spends two days a week observing in classrooms.",
    },
    since: 2023,
    avatarIllustration: {
      bg: "#fae4d8",
      skin: "#cf9670",
      hair: "#1f1a17",
      style: "bald",
      shirt: "#a9cdee",
    },
  },
];
