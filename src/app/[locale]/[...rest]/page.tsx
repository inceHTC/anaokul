import { notFound } from "next/navigation";

// Eşleşmeyen her yol, site düzeni ve doğru dil içinde 404 gösterir.
export default function CatchAll() {
  notFound();
}
