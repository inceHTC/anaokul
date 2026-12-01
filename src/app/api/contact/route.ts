import { createFormHandler } from "@/lib/form-handler";
import { sendNotification } from "@/lib/mail";
import { maskEmail } from "@/lib/mask";
import { contactSchema } from "@/schemas/contact";

export const POST = createFormHandler(contactSchema, async (data) => {
  const createdAt = new Date().toISOString();

  await sendNotification({
    subject: `İletişim formu: ${data.topic}`,
    replyTo: data.email,
    text: [
      `Ad: ${data.name}`,
      `E-posta: ${data.email}`,
      `Konu: ${data.topic}`,
      "",
      data.message,
    ].join("\n"),
    logSummary: {
      email: maskEmail(data.email),
      topic: data.topic,
      messageLength: String(data.message.length),
      createdAt,
    },
  });
});
