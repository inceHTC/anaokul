import { env, isDemoMode } from "@/lib/env";

type Notification = {
  subject: string;
  /** Tam metin: yalnızca e-postaya gider, loglanmaz. */
  text: string;
  replyTo?: string;
  /** Loglanabilecek, maskelenmiş özet. */
  logSummary: Record<string, string>;
};

/**
 * Demo modunda (RESEND_API_KEY yok) yalnızca maskelenmiş özet konsola yazılır.
 * Anahtar varsa Resend REST API'si ile bildirim gönderilir; ek bağımlılık yok.
 */
export async function sendNotification({
  subject,
  text,
  replyTo,
  logSummary,
}: Notification) {
  if (isDemoMode) {
    console.info(`[demo] ${subject}`, logSummary);
    return { delivered: false as const, demo: true as const };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "İlke Anaokulu <onboarding@resend.dev>",
      to: [env.CONTACT_TO_EMAIL],
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    // Gövdeyi loglamıyoruz: kişisel veri içerebilir.
    console.error(`[mail] Resend hata kodu: ${response.status}`);
    throw new Error("mail_failed");
  }

  console.info(`[mail] ${subject}`, logSummary);
  return { delivered: true as const, demo: false as const };
}
