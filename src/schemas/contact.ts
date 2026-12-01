import { z } from "zod";

export const CONTACT_TOPICS = ["tour", "general", "other"] as const;

export const contactSchema = z.object({
  name: z.string("nameShort").trim().min(2, "nameShort").max(80, "nameLong"),
  email: z.string("emailInvalid").trim().pipe(z.email("emailInvalid")),
  topic: z.enum(CONTACT_TOPICS, "topicRequired"),
  message: z
    .string("messageShort")
    .trim()
    .min(10, "messageShort")
    .max(2000, "messageLong"),
  consent: z.literal(true, "consentRequired"),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
