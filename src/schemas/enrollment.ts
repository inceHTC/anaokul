import { z } from "zod";

/*
 * Hata mesajları birer anahtardır (ör. "emailInvalid"); istemci bunları
 * messages/<dil>.json → forms.errors altından çevirir. Böylece aynı şema
 * hem tarayıcıda hem Route Handler'da kullanılır.
 */

export const AGE_GROUPS = ["oyun-grubu", "anaokulu", "yaz-kampi"] as const;
export const START_TERMS = ["eylul-2026", "subat-2027", "yaz-2027"] as const;

const phone = z
  .string("phoneInvalid")
  .trim()
  .regex(/^[0-9+()\s-]+$/, "phoneInvalid")
  .refine((v) => v.replace(/\D/g, "").length >= 10, "phoneInvalid")
  .refine((v) => v.replace(/\D/g, "").length <= 15, "phoneInvalid");

export const enrollmentSchema = z.object({
  parentName: z
    .string("nameShort")
    .trim()
    .min(2, "nameShort")
    .max(80, "nameLong"),
  email: z.string("emailInvalid").trim().pipe(z.email("emailInvalid")),
  phone,
  childAgeGroup: z.enum(AGE_GROUPS, "ageGroupRequired"),
  preferredStart: z.enum(START_TERMS, "startRequired"),
  message: z
    .string("messageLong")
    .trim()
    .max(1000, "messageLong")
    .optional()
    .default(""),
  consent: z.literal(true, "consentRequired"),
});

export type EnrollmentInput = z.input<typeof enrollmentSchema>;
export type EnrollmentData = z.output<typeof enrollmentSchema>;

/** Çok adımlı formda her adımın doğruladığı alanlar. */
export const ENROLLMENT_STEPS = [
  ["parentName", "email", "phone"],
  ["childAgeGroup"],
  ["preferredStart", "message"],
  ["consent"],
] as const satisfies ReadonlyArray<ReadonlyArray<keyof EnrollmentInput>>;
