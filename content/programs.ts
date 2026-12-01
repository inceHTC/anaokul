import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";
import type { AgeRange } from "@/lib/age";

import anaokulKart from "../public/photos/anaokl.jpg";
import oyunGrubuKart from "../public/photos/oyun.jpg";

type L = Record<Locale, string>;

export type ProgramIllustration = "blocks" | "magnifier" | "summer";

export type Program = {
  slug: string;
  ageRange: AgeRange;
  seasonal?: boolean;
  coverIllustration: ProgramIllustration;
  /** Program detayındaki fotoğraf (content/gallery.ts slug'ı) */
  photo: string;
  /** Program kartında `photo` yerine gösterilecek görsel (4:3) */
  cardImage?: StaticImageData;
  title: L;
  summary: L;
  intro: L;
  facts: { hours: L; group: L; teachers: L; start: L };
  /** Karşılaştırma tablosu için kısa değerler */
  compare: { english: L; meals: L };
  schedule: { time: string; title: L; text: L }[];
  outcomes: { title: L; text: L }[];
  faqs: { q: L; a: L }[];
};

// Örnek veri: kurgusal bir okulun programları.
export const programs: Program[] = [
  {
    slug: "oyun-grubu",
    ageRange: { minMonths: 24, maxMonths: 36 },
    coverIllustration: "blocks",
    photo: "eslestirme",
    cardImage: oyunGrubuKart,
    title: { tr: "Oyun Grubu", en: "Playgroup" },
    summary: {
      tr: "Yarım ya da tam gün. İlk hafta siz de sınıftasınız; ayrılığı çocuğunuzun hızında, birlikte planlıyoruz.",
      en: "Half or full days. You stay in the classroom for the first week, and we plan the goodbye at your child's pace, together.",
    },
    intro: {
      tr: "İki yaş, evden ilk kez ayrı bir dünyaya adım atılan yaş. Oyun Grubu'nda günün ritmi kısa ve tanıdık; kum, su, hamur ve şarkılarla geçen sabahlar, küçük bir grup ve çocuğunuzu hemen tanıyan iki öğretmen.",
      en: "Two is the age of a first step into a world away from home. Playgroup days have a short, familiar rhythm: mornings of sand, water, dough and songs, a small group, and two teachers who get to know your child straight away.",
    },
    facts: {
      hours: {
        tr: "08.30–12.30 ya da 08.30–17.00",
        en: "8:30–12:30 or 8:30–17:00",
      },
      group: { tr: "En fazla 10 çocuk", en: "Up to 10 children" },
      teachers: { tr: "2 öğretmen", en: "2 teachers" },
      start: { tr: "Eylül ve şubat", en: "September and February" },
    },
    compare: {
      english: { tr: "Şarkı ve oyunlarla", en: "Through songs and games" },
      meals: {
        tr: "Kahvaltı, öğle (tam gün)",
        en: "Breakfast, lunch (full day)",
      },
    },
    schedule: [
      {
        time: "08.30",
        title: { tr: "Karşılama", en: "Welcome" },
        text: {
          tr: "Kapıda tek tek karşılıyoruz; günün ilk oyunu serbest.",
          en: "We greet each child at the door, and the first game of the day is their choice.",
        },
      },
      {
        time: "09.30",
        title: { tr: "Kahvaltı", en: "Breakfast" },
        text: {
          tr: "Okul mutfağında hazırlanan sade bir kahvaltı.",
          en: "A simple breakfast made in the school kitchen.",
        },
      },
      {
        time: "10.00",
        title: { tr: "Duyu oyunları", en: "Sensory play" },
        text: {
          tr: "Kum, su, hamur, boya. Her gün bir masa, her hafta yeni bir malzeme.",
          en: "Sand, water, dough, paint. One table a day, a new material every week.",
        },
      },
      {
        time: "10.45",
        title: { tr: "Bahçe", en: "Garden" },
        text: {
          tr: "Hava ne olursa olsun dışarıdayız; yağmurluk ve botlar okulda.",
          en: "Outside whatever the weather; raincoats and boots stay at school.",
        },
      },
      {
        time: "11.45",
        title: { tr: "Şarkı ve hikâye", en: "Songs and a story" },
        text: {
          tr: "Kısa bir çember: bir şarkı Türkçe, bir şarkı İngilizce.",
          en: "A short circle: one song in Turkish, one in English.",
        },
      },
      {
        time: "12.30",
        title: { tr: "Öğle yemeği ve uyku", en: "Lunch and nap" },
        text: {
          tr: "Yarım gün grubu bu saatte ayrılır; tam gün grubu yemekten sonra uyur.",
          en: "The half-day group heads home; the full-day group naps after lunch.",
        },
      },
      {
        time: "15.00",
        title: { tr: "İkindi ve atölye", en: "Snack and workshop" },
        text: {
          tr: "Meyve molası, ardından küçük bir müzik ya da boyama atölyesi.",
          en: "A fruit break, then a small music or painting workshop.",
        },
      },
      {
        time: "17.00",
        title: { tr: "Veda", en: "Home time" },
        text: {
          tr: "Günün kısa özetini teslim ederken sözlü olarak paylaşıyoruz.",
          en: "We share a quick summary of the day at pick-up.",
        },
      },
    ],
    outcomes: [
      {
        title: { tr: "Güvenle ayrılmak", en: "Saying goodbye with confidence" },
        text: {
          tr: "Sabah vedası bir rutine dönüşür; çocuk dönüleceğini bilir.",
          en: "The morning goodbye becomes a routine; your child knows you will come back.",
        },
      },
      {
        title: { tr: "Kendini ifade etmek", en: "Finding their words" },
        text: {
          tr: "İhtiyaçlarını kelimelerle, işaretlerle, çizimle anlatmayı dener.",
          en: "They try telling us what they need with words, gestures and drawings.",
        },
      },
      {
        title: {
          tr: "Elleriyle iş yapmak",
          en: "Doing things with their hands",
        },
        text: {
          tr: "Kaşık tutmak, fırça kullanmak, hamuru açmak: ince motor beceriler oyunla gelişir.",
          en: "Holding a spoon, using a brush, rolling dough: fine motor skills grow through play.",
        },
      },
      {
        title: { tr: "Sırayla oynamak", en: "Taking turns" },
        text: {
          tr: "Küçük grupta paylaşmayı ve beklemeyi deneyimleyerek öğrenir.",
          en: "In a small group they learn to share and wait by doing it.",
        },
      },
    ],
    faqs: [
      {
        q: {
          tr: "Tuvalet eğitimi tamamlanmış olmalı mı?",
          en: "Does my child need to be toilet trained?",
        },
        a: {
          tr: "Hayır. Bu yaşta çoğu çocuk süreçtedir; evdeki yöntemle uyumlu ilerlemek için sizinle birlikte plan yaparız.",
          en: "No. Most children are still learning at this age, and we plan together so school matches what you do at home.",
        },
      },
      {
        q: {
          tr: "Uyum süreci ne kadar sürer?",
          en: "How long does settling in take?",
        },
        a: {
          tr: "Genellikle iki hafta. İlk hafta siz de sınıftasınız; ikinci hafta ayrı kalma süresini çocuğunuzun hızında uzatırız.",
          en: "Usually two weeks. You stay in the classroom for the first week, and in the second we lengthen time apart at your child's pace.",
        },
      },
      {
        q: {
          tr: "Yemekler nerede hazırlanıyor?",
          en: "Where are meals prepared?",
        },
        a: {
          tr: "Okulun kendi mutfağında, her gün taze. Haftalık menü her pazartesi ailelere gönderilir; alerjiler için ayrı tabak hazırlanır.",
          en: "In the school's own kitchen, fresh every day. The weekly menu goes to families each Monday, and allergies get a separate plate.",
        },
      },
    ],
  },
  {
    slug: "anaokulu",
    ageRange: { minMonths: 36, maxMonths: 72 },
    coverIllustration: "magnifier",
    photo: "kalemler-cember",
    cardImage: anaokulKart,
    title: { tr: "Anaokulu", en: "Preschool" },
    summary: {
      tr: "Proje tabanlı tam gün program. Her gün İngilizce oyun saati, her hava koşulunda bahçe zamanı.",
      en: "A full-day, project-based programme. English play time every day, and garden time in all weather.",
    },
    intro: {
      tr: "Üç ila altı yaş, soruların en çok sorulduğu yıllar. Anaokulu programında günün merkezinde çocukların seçtiği projeler var; harfler, sayılar ve İngilizce bu projelerin içinde, ihtiyaç duyuldukça geliyor.",
      en: "Three to six are the years of the most questions. At the heart of the Preschool day are projects the children choose; letters, numbers and English come in through those projects, as they are needed.",
    },
    facts: {
      hours: { tr: "07.30–18.30", en: "7:30–18:30" },
      group: { tr: "En fazla 14 çocuk", en: "Up to 14 children" },
      teachers: {
        tr: "2 öğretmen, biri İngilizce",
        en: "2 teachers, one English-speaking",
      },
      start: {
        tr: "Eylül; kontenjan varsa yıl içinde",
        en: "September, or mid-year if places allow",
      },
    },
    compare: {
      english: { tr: "Her gün, yaklaşık 2 saat", en: "Daily, about 2 hours" },
      meals: { tr: "Kahvaltı, öğle, ikindi", en: "Breakfast, lunch, snack" },
    },
    schedule: [
      {
        time: "07.30",
        title: { tr: "Erken karşılama", en: "Early drop-off" },
        text: {
          tr: "Erken gelenler için sakin bir köşe: kitaplar, yapbozlar.",
          en: "A quiet corner for early arrivals: books and puzzles.",
        },
      },
      {
        time: "08.45",
        title: { tr: "Kahvaltı", en: "Breakfast" },
        text: {
          tr: "Masayı çocuklar kurar, sırayla.",
          en: "The children take turns laying the table.",
        },
      },
      {
        time: "09.15",
        title: { tr: "Sabah çemberi", en: "Morning circle" },
        text: {
          tr: "Günün planı, hava durumu ve dünkü sorulara dönüş.",
          en: "The plan for the day, the weather, and yesterday's questions.",
        },
      },
      {
        time: "09.45",
        title: { tr: "Proje zamanı", en: "Project time" },
        text: {
          tr: "Sınıfın o haftaki sorusunun peşinde: deney, çizim, ölçme, inşa.",
          en: "Following the class's question of the week: experimenting, drawing, measuring, building.",
        },
      },
      {
        time: "11.00",
        title: { tr: "Bahçe", en: "Garden" },
        text: {
          tr: "Koşmak, tırmanmak, sebze tarhıyla ilgilenmek.",
          en: "Running, climbing and looking after the vegetable bed.",
        },
      },
      {
        time: "12.00",
        title: { tr: "Öğle yemeği ve dinlenme", en: "Lunch and rest" },
        text: {
          tr: "Yemekten sonra uyumak isteyen uyur, diğerleri sessiz kitap saatinde.",
          en: "After lunch, those who want to sleep do; the rest have quiet book time.",
        },
      },
      {
        time: "13.45",
        title: { tr: "İngilizce oyun saati", en: "English play time" },
        text: {
          tr: "Oyunlar, şarkılar ve günlük rutinler İngilizce.",
          en: "Games, songs and everyday routines in English.",
        },
      },
      {
        time: "14.30",
        title: { tr: "Atölye", en: "Workshop" },
        text: {
          tr: "Sanat, müzik ve mutfak atölyeleri gün gün dönüşümlü.",
          en: "Art, music and kitchen workshops rotate day by day.",
        },
      },
      {
        time: "16.00",
        title: { tr: "Serbest oyun ve veda", en: "Free play and home time" },
        text: {
          tr: "İkindi kahvaltısının ardından aileler 18.30'a kadar teslim alabilir.",
          en: "After an afternoon snack, families can collect until 18:30.",
        },
      },
    ],
    outcomes: [
      {
        title: { tr: "Okula hazırlık", en: "Ready for school" },
        text: {
          tr: "Harf ve sayı farkındalığı, kalem tutma, bir işi sonuna kadar götürme.",
          en: "Awareness of letters and numbers, holding a pencil, seeing a task through.",
        },
      },
      {
        title: { tr: "İki dilde rahatlık", en: "At ease in two languages" },
        text: {
          tr: "İngilizceyi bir ders olarak değil, günün doğal bir parçası olarak duyar.",
          en: "English is heard as a natural part of the day, not as a lesson.",
        },
      },
      {
        title: { tr: "Araştırma alışkanlığı", en: "A habit of finding out" },
        text: {
          tr: "Bir soruyu nasıl yanıtlayacağını planlar, dener, sonucu anlatır.",
          en: "They plan how to answer a question, try it out, and explain what they found.",
        },
      },
      {
        title: { tr: "Birlikte çalışmak", en: "Working together" },
        text: {
          tr: "Grup projelerinde fikir sunmayı, dinlemeyi ve uzlaşmayı öğrenir.",
          en: "Group projects teach them to put an idea forward, listen and agree.",
        },
      },
    ],
    faqs: [
      {
        q: {
          tr: "İlkokula hazırlık programınız var mı?",
          en: "Do you prepare children for primary school?",
        },
        a: {
          tr: "Son yılda haftada üç sabah okul öncesi hazırlık çalışması yapıyoruz. Yine de amacımız erken okuma değil; dikkat süresi, öz bakım ve özgüven.",
          en: "In the final year we hold school-readiness sessions three mornings a week. Even so, our aim is not early reading but attention span, self-care and confidence.",
        },
      },
      {
        q: { tr: "Ödev veriliyor mu?", en: "Is there homework?" },
        a: {
          tr: "Hayır. Bazen projeye evden bir nesne ya da bir soru getirilmesini isteriz; o kadar.",
          en: "No. Sometimes we ask children to bring an object or a question from home for a project, and that's all.",
        },
      },
      {
        q: { tr: "Okul servisi var mı?", en: "Is there a school bus?" },
        a: {
          tr: "Bu örnek okulda servis yok; çoğu aile yürüme mesafesinde oturuyor.",
          en: "This sample school has no bus; most families live within walking distance.",
        },
      },
    ],
  },
  {
    slug: "yaz-kampi",
    ageRange: { minMonths: 36, maxMonths: 72, unit: "years" },
    seasonal: true,
    coverIllustration: "summer",
    photo: "kum-havuzu",
    title: { tr: "Yaz Kampı", en: "Summer Camp" },
    summary: {
      tr: "Temmuz ve ağustosta dört haftalık dönemler: su oyunları, bahçe ve atölyeler. Okulumuzun öğrencisi olmanız gerekmiyor.",
      en: "Four-week sessions in July and August: water play, gardening and workshops. Open to children from other schools too.",
    },
    intro: {
      tr: "Yaz kampında takvim yok, ödev yok, bolca açık hava var. Sabahlar su ve kumla, öğleden sonralar bahçe ve atölyelerle geçiyor. Her dönem, çocukların hazırladığı küçük bir yaz sergisiyle kapanıyor.",
      en: "At summer camp there is no timetable to keep up with, no homework, and lots of fresh air. Mornings are for water and sand, afternoons for the garden and workshops. Each session closes with a small summer exhibition the children put together.",
    },
    facts: {
      hours: { tr: "08.30–16.30", en: "8:30–16:30" },
      group: { tr: "En fazla 12 çocuk", en: "Up to 12 children" },
      teachers: { tr: "2 öğretmen", en: "2 teachers" },
      start: {
        tr: "Temmuz ve ağustos, 4'er hafta",
        en: "July and August, 4 weeks each",
      },
    },
    compare: {
      english: { tr: "Oyunlarda, isteğe bağlı", en: "In games, optional" },
      meals: { tr: "Kahvaltı, öğle, ikindi", en: "Breakfast, lunch, snack" },
    },
    schedule: [
      {
        time: "08.30",
        title: { tr: "Karşılama", en: "Welcome" },
        text: {
          tr: "Güneş kremi, şapka ve günün planı.",
          en: "Sun cream, hats and the plan for the day.",
        },
      },
      {
        time: "09.00",
        title: { tr: "Kahvaltı", en: "Breakfast" },
        text: { tr: "Bahçede, gölgede.", en: "In the garden, in the shade." },
      },
      {
        time: "09.30",
        title: { tr: "Su ve kum", en: "Water and sand" },
        text: {
          tr: "Su kanalları, kum kaleleri, ıslanmak serbest.",
          en: "Water channels, sandcastles; getting wet is allowed.",
        },
      },
      {
        time: "11.00",
        title: { tr: "Atölye", en: "Workshop" },
        text: {
          tr: "Doğadan baskı, kil, ritim ve dans.",
          en: "Nature printing, clay, rhythm and dance.",
        },
      },
      {
        time: "12.15",
        title: { tr: "Öğle ve dinlenme", en: "Lunch and rest" },
        text: {
          tr: "Serin bir sınıfta hikâye ve uyku.",
          en: "Stories and a nap in a cool classroom.",
        },
      },
      {
        time: "14.00",
        title: { tr: "Bahçe", en: "Garden" },
        text: {
          tr: "Sebze sulama, toplama, ölçme.",
          en: "Watering, picking and measuring vegetables.",
        },
      },
      {
        time: "15.30",
        title: { tr: "İkindi ve veda", en: "Snack and home time" },
        text: {
          tr: "Meyve, serbest oyun ve 16.30'da teslim.",
          en: "Fruit, free play and collection at 16:30.",
        },
      },
    ],
    outcomes: [
      {
        title: { tr: "Yeni arkadaşlar", en: "New friends" },
        text: {
          tr: "Farklı okullardan gelen çocuklarla küçük bir grup olmak.",
          en: "Becoming a small group with children from different schools.",
        },
      },
      {
        title: { tr: "Açık havada hareket", en: "Moving outdoors" },
        text: {
          tr: "Günün yarısından fazlası bahçede geçer.",
          en: "More than half the day is spent in the garden.",
        },
      },
      {
        title: { tr: "Bir şey yetiştirmek", en: "Growing something" },
        text: {
          tr: "Tohumdan hasada küçük bir bahçe sorumluluğu.",
          en: "Looking after a small bed, from seed to harvest.",
        },
      },
      {
        title: { tr: "Bir işi bitirmek", en: "Finishing something" },
        text: {
          tr: "Dönem sonu sergisinde kendi işini ailesine anlatır.",
          en: "At the end-of-session exhibition they show their own work to their family.",
        },
      },
    ],
    faqs: [
      {
        q: {
          tr: "Okulunuzun öğrencisi olmak gerekiyor mu?",
          en: "Does my child need to attend your school?",
        },
        a: {
          tr: "Hayır. Yaz kampı 3–6 yaş arası tüm çocuklara açık.",
          en: "No. Summer camp is open to all children aged 3 to 6.",
        },
      },
      {
        q: {
          tr: "Daha kısa süreli katılım mümkün mü?",
          en: "Can we join for a shorter time?",
        },
        a: {
          tr: "En az iki hafta öneriyoruz; ilk hafta genellikle uyumla geçiyor. Kontenjan varsa iki haftalık kayıt alıyoruz.",
          en: "We recommend at least two weeks, as the first is usually for settling in. Two-week places are available when there is room.",
        },
      },
      {
        q: { tr: "Yanında ne getirmeli?", en: "What should my child bring?" },
        a: {
          tr: "Şapka, su matarası, yedek kıyafet ve ıslanabilecek ayakkabı. Güneş kremini okul sağlıyor.",
          en: "A hat, a water bottle, a change of clothes and shoes that can get wet. The school provides sun cream.",
        },
      },
    ],
  },
];

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}
