"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { useTranslations } from "next-intl";
import {
  CONTACT_TOPICS,
  contactSchema,
  type ContactData,
  type ContactInput,
} from "@/schemas/contact";
import {
  Checkbox,
  Choice,
  ChoiceGroup,
  ErrorSummary,
  Honeypot,
  TextArea,
  TextField,
  postJson,
} from "./fields";

type Field = FieldPath<ContactInput>;
const ORDER: Field[] = ["name", "email", "topic", "message", "consent"];
const fieldId = (f: string) => `contact-${f}`;

export function ContactForm() {
  const t = useTranslations("contactPage.form");
  const ts = useTranslations("contactPage.success");
  const te = useTranslations("forms.errors");
  const [showSummary, setShowSummary] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ email: string; demo: boolean } | null>(
    null,
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", message: "" },
  });

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const summaryErrors = showSummary
    ? ORDER.filter((f) => errors[f]?.message).map((f) => ({
        id: fieldId(f),
        message: String(errors[f]?.message),
      }))
    : [];

  const focusSummary = () =>
    requestAnimationFrame(() => summaryRef.current?.focus());

  const onValid = async (data: ContactData) => {
    setSubmitError(null);
    const { status, data: body } = await postJson("/api/contact", {
      ...data,
      website: honeypotRef.current?.value ?? "",
    });
    if (status === 200) {
      setSent({
        email: data.email,
        demo: Boolean((body as { demo?: boolean } | null)?.demo),
      });
      return;
    }
    if (
      status === 400 &&
      body &&
      typeof body === "object" &&
      "fieldErrors" in body
    ) {
      for (const [field, messages] of Object.entries(
        (body as { fieldErrors: Record<string, string[]> }).fieldErrors,
      )) {
        setError(field as Field, { message: messages[0] });
      }
      setShowSummary(true);
      focusSummary();
      return;
    }
    setSubmitError(
      status === 429 ? "rateLimited" : status === 0 ? "network" : "server",
    );
  };

  if (sent) {
    return (
      <div className="rounded-[1.75rem] bg-surface p-7 ring-1 ring-line sm:p-10">
        <h2
          ref={successRef}
          tabIndex={-1}
          className="text-3xl focus:outline-none"
        >
          {ts("title")}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {ts("text", { email: sent.email })}
        </p>
        {sent.demo && (
          <p className="mt-6 rounded-2xl bg-sky-100 px-5 py-4 text-sm text-ink-900">
            {ts("demoNote")}
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            reset();
            setSent(null);
          }}
          className="btn-press mt-8 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink/15 px-6 font-semibold hover:border-ink/40"
        >
          {ts("again")}
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      aria-labelledby="contact-form-title"
      onSubmit={(e) =>
        void handleSubmit(onValid, () => {
          setShowSummary(true);
          focusSummary();
        })(e)
      }
      className="relative space-y-6 rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-10"
    >
      <h2 id="contact-form-title" className="text-3xl">
        {t("title")}
      </h2>
      <ErrorSummary ref={summaryRef} errors={summaryErrors} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          {...register("name")}
          id={fieldId("name")}
          label={t("name")}
          autoComplete="name"
          error={errors.name?.message}
        />
        <TextField
          {...register("email")}
          id={fieldId("email")}
          type="email"
          inputMode="email"
          label={t("email")}
          autoComplete="email"
          error={errors.email?.message}
        />
      </div>
      <ChoiceGroup
        name="topic"
        legend={t("topicLegend")}
        error={errors.topic?.message}
      >
        {CONTACT_TOPICS.map((topic, i) => (
          <Choice
            key={topic}
            {...register("topic")}
            id={i === 0 ? fieldId("topic") : undefined}
            value={topic}
            label={t(`topics.${topic}`)}
            invalid={!!errors.topic}
          />
        ))}
      </ChoiceGroup>
      <TextArea
        {...register("message")}
        id={fieldId("message")}
        label={t("message")}
        error={errors.message?.message}
      />
      <Checkbox
        {...register("consent")}
        id={fieldId("consent")}
        label={t("consent")}
        error={errors.consent?.message}
      />
      <Honeypot ref={honeypotRef} />
      {submitError && (
        <p
          role="alert"
          className="rounded-2xl border-2 border-brand-700 bg-brand-50 px-5 py-4 font-medium text-ink-900"
        >
          {te(submitError)}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-press inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-7 font-semibold text-accent-ink hover:bg-accent-hover disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
