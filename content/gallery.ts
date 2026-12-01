import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";

import eslestirme from "../public/photos/eslestirme.jpg";
import kaydirak from "../public/photos/kaydirak.jpg";
import kalemlerCember from "../public/photos/kalemler-cember.jpg";
import kalemlerPembe from "../public/photos/kalemler-pembe.jpg";
import ksilofon from "../public/photos/ksilofon.jpg";
import kumHavuzu from "../public/photos/kum-havuzu.jpg";
import kurabiye from "../public/photos/kurabiye.jpg";
import oyunHamuru from "../public/photos/oyun-hamuru.jpg";
import sonbahar from "../public/photos/sonbahar-yapraklari.jpg";
import suluboya from "../public/photos/suluboya.jpg";
import yapboz from "../public/photos/yapboz.jpg";

export type GalleryCategory =
  "art" | "music" | "play" | "kitchen" | "garden" | "nature";

export type GalleryPhoto = {
  slug: string;
  image: StaticImageData;
  category: GalleryCategory;
  alt: Record<Locale, string>;
  credit: { author: string; licence: string; licenceUrl: string; page: string };
};

/*
 * Fotoğraflar Wikimedia Commons'tan, açık lisanslı temsilî karelerdir
 * (çocuk yüzü içermez). Gerçek bir okulda kurumun kendi fotoğraflarıyla
 * değiştirilir. Lisanslar README'de de listelenir.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    slug: "suluboya",
    image: suluboya,
    category: "art",
    alt: {
      tr: "Masada açık bir suluboya paleti, fırçalar ve keçeli kalemler.",
      en: "An open watercolour palette, brushes and felt-tip pens on a table.",
    },
    credit: {
      author: "Shixart1985",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Colorful_art_supplies_arranged_on_a_table_featuring_paints,_markers,_and_paper_ready_for_creative_projects_during_a_sunny_afternoon.jpg",
    },
  },
  {
    slug: "kaydirak",
    image: kaydirak,
    category: "garden",
    alt: {
      tr: "Kumun üzerinde duran turuncu bir kaydırak, arkasında ağaçlar ve mavi gökyüzü.",
      en: "An orange slide standing on sand, with trees and a blue sky behind it.",
    },
    credit: {
      author: "DocteurCosmos",
      licence: "CC BY 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by/3.0",
      page: "https://commons.wikimedia.org/wiki/File:Playground_slide_close-up.jpg",
    },
  },
  {
    slug: "kurabiye",
    image: kurabiye,
    category: "kitchen",
    alt: {
      tr: "Unlu tezgâhta açılmış hamurdan kalıplarla kurabiye kesen küçük eller.",
      en: "Small hands pressing cookie cutters into rolled dough on a floury worktop.",
    },
    credit: {
      author: "Shixart1985",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Two_children%27s_hands_press_colorful_cookie_cutters_into_rolled_dough_on_a_flour-dusted_countertop.jpg",
    },
  },
  {
    slug: "ksilofon",
    image: ksilofon,
    category: "music",
    alt: {
      tr: "Ahşap masada renkli tuşlu bir oyuncak ksilofon ve tokmağı.",
      en: "A toy xylophone with colourful bars and its mallet on a wooden table.",
    },
    credit: {
      author: "Frédérique Voisin-Demery",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Toy_xylophone.jpg",
    },
  },
  {
    slug: "oyun-hamuru",
    image: oyunHamuru,
    category: "art",
    alt: {
      tr: "Kırmızı masada oyun hamuru, pembe kalıplar ve merdaneyle çalışan eller.",
      en: "Hands working with play dough, pink cutters and a rolling pin on a red table.",
    },
    credit: {
      author: "Shixart1985",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Child_is_playing_with_play_dough_on_the_red_table_from_above.jpg",
    },
  },
  {
    slug: "eslestirme",
    image: eslestirme,
    category: "play",
    alt: {
      tr: "Renkli ahşap çubukları tahtadaki deliklere yerleştiren bir el.",
      en: "A hand placing colourful wooden pegs into the holes of a board.",
    },
    credit: {
      author: "Shixart1985",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Child_engaging_in_colorful_wooden_block_sorting_activity.jpg",
    },
  },
  {
    slug: "kum-havuzu",
    image: kumHavuzu,
    category: "garden",
    alt: {
      tr: "Ahşap kazıklarla çevrili kum havuzunda kova ve kürekler.",
      en: "Buckets and spades in a sandpit edged with wooden posts.",
    },
    credit: {
      author: "Wikimedia Commons",
      licence: "CC BY 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by/3.0",
      page: "https://commons.wikimedia.org/wiki/File:Sandbox_with_toys_detail.JPG",
    },
  },
  {
    slug: "kalemler-cember",
    image: kalemlerCember,
    category: "art",
    alt: {
      tr: "Uçları ortada buluşacak şekilde çember hâlinde dizilmiş kuru boya kalemleri.",
      en: "Colouring pencils arranged in a circle with their tips meeting in the middle.",
    },
    credit: {
      author: "MichaelMaggs",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      page: "https://commons.wikimedia.org/wiki/File:Colouring_pencils.jpg",
    },
  },
  {
    slug: "yapboz",
    image: yapboz,
    category: "play",
    alt: {
      tr: "Ahşap masaya dağılmış kırmızı yapboz parçaları.",
      en: "Red jigsaw pieces scattered across a wooden table.",
    },
    credit: {
      author: "Profpcde",
      licence: "CC0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0",
      page: "https://commons.wikimedia.org/wiki/File:Red_jigsaw_puzzle_pieces_2.jpg",
    },
  },
  {
    slug: "sonbahar-yapraklari",
    image: sonbahar,
    category: "nature",
    alt: {
      tr: "Mavi gökyüzünün önünde kırmızıya dönmüş sonbahar yaprakları.",
      en: "Autumn leaves turned red against a blue sky.",
    },
    credit: {
      author: "Sheba_Also",
      licence: "CC BY-SA 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Autumn_leaves_of_Canberra-04_(5856173402).jpg",
    },
  },
  {
    slug: "kalemler-pembe",
    image: kalemlerPembe,
    category: "art",
    alt: {
      tr: "Pembe bir zeminde yan yana dizilmiş renkli kalemler.",
      en: "Coloured pencils lined up side by side on a pink background.",
    },
    credit: {
      author: "Artsy Crafty",
      licence: "CC0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0",
      page: "https://commons.wikimedia.org/wiki/File:Colored_pencils_lined_up_on_pink_surface.jpg",
    },
  },
];

export function getPhoto(slug: string): GalleryPhoto {
  const photo = galleryPhotos.find((p) => p.slug === slug);
  if (!photo) throw new Error(`Galeri fotoğrafı bulunamadı: ${slug}`);
  return photo;
}
