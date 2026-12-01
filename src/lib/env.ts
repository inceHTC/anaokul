import { z } from "zod";

const optional = z
  .string()
  .optional()
  .transform((v) => (v ? v : undefined));

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  RESEND_API_KEY: optional,
  CONTACT_TO_EMAIL: z.email().default("merhaba@ornek.com"),
});

/**
 * Site adresi: açıkça verilmişse o; yoksa Vercel'in verdiği alan adı
 * (production'da kalıcı alan adı, önizlemelerde dağıtım adresi); o da yoksa
 * yerel geliştirme adresi. Böylece canonical, sitemap ve OG adresleri
 * Vercel'de ek ayar gerektirmeden doğru olur.
 */
function siteUrl(): string | undefined {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  return vercelHost ? `https://${vercelHost}` : undefined;
}

const parsed = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: siteUrl(),
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL || undefined,
});

if (!parsed.success) {
  // Yalnızca alan adlarını yaz; değerleri asla loglama.
  const fields = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
  throw new Error(`Geçersiz ortam değişkenleri: ${fields}`);
}

export const env = parsed.data;
export const isDemoMode = !env.RESEND_API_KEY;
