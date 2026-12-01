import { createFormHandler } from "@/lib/form-handler";
import { sendNotification } from "@/lib/mail";
import { maskEmail, maskPhone } from "@/lib/mask";
import { enrollmentSchema } from "@/schemas/enrollment";

export const POST = createFormHandler(enrollmentSchema, async (data) => {
  const createdAt = new Date().toISOString();

  // Faz 2: Supabase `enrollment_inquiries` tablosuna yazılacak (RLS: yalnızca admin okur).
  await sendNotification({
    subject: `Yeni ön kayıt: ${data.childAgeGroup} · ${data.preferredStart}`,
    replyTo: data.email,
    text: [
      `Veli: ${data.parentName}`,
      `E-posta: ${data.email}`,
      `Telefon: ${data.phone}`,
      `Program: ${data.childAgeGroup}`,
      `Başlangıç: ${data.preferredStart}`,
      `Mesaj: ${data.message || "-"}`,
      `Tarih: ${createdAt}`,
    ].join("\n"),
    logSummary: {
      email: maskEmail(data.email),
      phone: maskPhone(data.phone),
      childAgeGroup: data.childAgeGroup,
      preferredStart: data.preferredStart,
      createdAt,
    },
  });
});
