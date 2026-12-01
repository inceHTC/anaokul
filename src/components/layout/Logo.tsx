import Image from "next/image";
import logo from "../../../public/brand/ilke-logo.png";
import { cn } from "@/lib/utils";

/**
 * İlke Anaokulu logosu (şeffaf PNG, scripts/process-logo.mjs ile hazırlanır).
 * Görsel bir bağlantının içindeyse alt metni bağlantı adı olur; bu yüzden
 * alt metin çağıran yerden gelir.
 */
export function Logo({
  alt,
  className,
  priority,
  sizes = "120px",
}: {
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={logo}
      alt={alt}
      loading={priority ? "eager" : undefined}
      sizes={sizes}
      className={cn("h-auto w-auto", className)}
    />
  );
}
