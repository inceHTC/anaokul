"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import { programs } from "@content/programs";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatAgeRange } from "@/lib/age";
import { cn } from "@/lib/utils";
import {
  AGE_GROUPS,
  ENROLLMENT_STEPS,
  START_TERMS,
  enrollmentSchema,
  type EnrollmentData,
  type EnrollmentInput,
} from "@/schemas/enrollment";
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

type Field = FieldPath<EnrollmentInput>;
const STEP_KEYS = ["parent", "child", "preference", "confirm"] as const;
const TOTAL = STEP_KEYS.length;

export function EnrollmentForm() {
  const t = useTranslations("enrolPage.form");
  const ts = useTranslations("enrolPage.success");
  const te = useTranslations("forms.errors");
  const locale = useLocale() as Locale;

  const [step, setStep] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState<{
    data: EnrollmentData;
    demo: boolean;
  } | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const {
    register,
    trigger,
    handleSubmit,
    getValues,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnrollmentInput, unknown, EnrollmentData>({
    resolver: zodResolver(enrollmentSchema),
    mode: "onTouched",
    defaultValues: { parentName: "", email: "", phone: "", message: "" },
  });

  // Program sayfasından gelindiyse (?program=anaokulu) seçimi önceden doldur.
  useEffect(() => {
    const program = new URLSearchParams(window.location.search).get("program");
    if (program && (AGE_GROUPS as readonly string[]).includes(program)) {
      setValue("childAgeGroup", program as EnrollmentInput["childAgeGroup"]);
    }
  }, [setValue]);

  // Adım değişince odağı adım başlığına taşı (ilk yüklemede değil).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const stepFields = ENROLLMENT_STEPS[step] as readonly Field[];
  const currentErrors = showSummary
    ? stepFields
        .filter((f) => errors[f]?.message)
        .map((f) => ({ id: fieldId(f), message: String(errors[f]?.message) }))
    : [];

  const focusSummary = () =>
    requestAnimationFrame(() => summaryRef.current?.focus());

  const next = async () => {
    const ok = await trigger(stepFields as Field[]);
    if (!ok) {
      setShowSummary(true);
      focusSummary();
      return;
    }
    setShowSummary(false);
    setStep((s) => Math.min(s + 1, TOTAL - 1));
  };

  const goTo = (target: number) => {
    setShowSummary(false);
    setStep(target);
  };

  const onValid = async (data: EnrollmentData) => {
    setSubmitError(null);
    const { status, data: body } = await postJson("/api/enrollment", {
      ...data,
      website: honeypotRef.current?.value ?? "",
    });

    if (status === 200) {
      setSent({
        data,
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
      const fieldErrors = (body as { fieldErrors: Record<string, string[]> })
        .fieldErrors;
      const firstStep = ENROLLMENT_STEPS.findIndex((fields) =>
        (fields as readonly string[]).some((f) => f in fieldErrors),
      );
      for (const [field, messages] of Object.entries(fieldErrors)) {
        setError(field as Field, { message: messages[0] });
      }
      setShowSummary(true);
      if (firstStep >= 0) setStep(firstStep);
      focusSummary();
      return;
    }
    setSubmitError(
      status === 429 ? "rateLimited" : status === 0 ? "network" : "server",
    );
  };

  const onInvalid = () => {
    setShowSummary(true);
    focusSummary();
  };

  /* ─── Başarı ekranı ─── */
  if (sent) {
    const d = sent.data;
    const program = programs.find((p) => p.slug === d.childAgeGroup);
    return (
      <div className="rounded-[1.75rem] bg-surface p-7 ring-1 ring-line sm:p-10">
        <div className="flex size-14 items-center justify-center rounded-full bg-sun-100">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-7 text-brand-700"
          >
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 text-3xl leading-tight focus:outline-none"
        >
          {ts("title")}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {ts("text", { name: d.parentName, phone: d.phone })}
        </p>
        <h3 className="mt-8 text-xl">{ts("summary")}</h3>
        <SummaryList
          rows={[
            [t("parentName"), d.parentName],
            [t("email"), d.email],
            [t("phone"), d.phone],
            [
              t("steps.child"),
              program ? program.title[locale] : d.childAgeGroup,
            ],
            [t("preferredStartLegend"), t(`terms.${d.preferredStart}`)],
            [t("message"), d.message || t("empty")],
          ]}
        />
        {sent.demo && (
          <p className="mt-6 rounded-2xl bg-sky-100 px-5 py-4 text-sm text-ink-900">
            {ts("demoNote")}
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              reset();
              setSent(null);
              setStep(0);
            }}
            className="btn-press inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink/15 px-6 font-semibold hover:border-ink/40"
          >
            {ts("again")}
          </button>
          <Link
            href="/"
            className="btn-press inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink hover:bg-accent-hover"
          >
            {ts("home")}
          </Link>
        </div>
      </div>
    );
  }

  const values = getValues();
  const selectedProgram = programs.find((p) => p.slug === values.childAgeGroup);

  return (
    <form
      noValidate
      onSubmit={(e) => void handleSubmit(onValid, onInvalid)(e)}
      className="relative rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-10"
    >
      {/* İlerleme göstergesi */}
      <nav aria-label={t("progressLabel")}>
        <ol className="grid grid-cols-4 gap-2">
          {STEP_KEYS.map((key, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={key} aria-current={current ? "step" : undefined}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => goTo(i)}
                  className="group flex w-full flex-col gap-2 text-left disabled:cursor-default"
                >
                  <span
                    className={cn(
                      "h-1.5 w-full rounded-full transition-colors",
                      done || current ? "bg-accent" : "bg-line",
                    )}
                  />
                  <span
                    className={cn(
                      "hidden text-sm sm:block",
                      current ? "font-semibold text-ink" : "text-ink-muted",
                      done && "group-hover:text-ink group-hover:underline",
                    )}
                  >
                    {t(`steps.${key}`)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <p className="mt-8 text-sm font-semibold tracking-wide text-link uppercase">
        {t("stepOf", { n: step + 1, total: TOTAL })}
      </p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 text-3xl focus:outline-none"
      >
        {t(`steps.${STEP_KEYS[step]}`)}
      </h2>

      <div className="mt-6 space-y-6">
        <ErrorSummary ref={summaryRef} errors={currentErrors} />

        {step === 0 && (
          <>
            <TextField
              {...register("parentName")}
              id={fieldId("parentName")}
              label={t("parentName")}
              autoComplete="name"
              error={errors.parentName?.message}
            />
            <TextField
              {...register("email")}
              id={fieldId("email")}
              type="email"
              inputMode="email"
              label={t("email")}
              hint={t("emailHint")}
              autoComplete="email"
              error={errors.email?.message}
            />
            <TextField
              {...register("phone")}
              id={fieldId("phone")}
              type="tel"
              inputMode="tel"
              label={t("phone")}
              hint={t("phoneHint")}
              autoComplete="tel"
              error={errors.phone?.message}
            />
          </>
        )}

        {step === 1 && (
          <ChoiceGroup
            name="childAgeGroup"
            legend={t("childAgeGroupLegend")}
            error={errors.childAgeGroup?.message}
          >
            {programs.map((p, i) => (
              <Choice
                key={p.slug}
                {...register("childAgeGroup")}
                id={i === 0 ? fieldId("childAgeGroup") : undefined}
                value={p.slug}
                label={p.title[locale]}
                description={formatAgeRange(p.ageRange, locale)}
                invalid={!!errors.childAgeGroup}
              />
            ))}
          </ChoiceGroup>
        )}

        {step === 2 && (
          <>
            <ChoiceGroup
              name="preferredStart"
              legend={t("preferredStartLegend")}
              error={errors.preferredStart?.message}
            >
              {START_TERMS.map((term, i) => (
                <Choice
                  key={term}
                  {...register("preferredStart")}
                  id={i === 0 ? fieldId("preferredStart") : undefined}
                  value={term}
                  label={t(`terms.${term}`)}
                  invalid={!!errors.preferredStart}
                />
              ))}
            </ChoiceGroup>
            <TextArea
              {...register("message")}
              id={fieldId("message")}
              label={t("message")}
              hint={t("messageHint")}
              optional
              error={errors.message?.message}
            />
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <h3 className="text-xl">{t("summaryTitle")}</h3>
              <SummaryList
                rows={[
                  [t("parentName"), values.parentName, 0],
                  [t("email"), values.email, 0],
                  [t("phone"), values.phone, 0],
                  [
                    t("steps.child"),
                    selectedProgram ? selectedProgram.title[locale] : "",
                    1,
                  ],
                  [
                    t("preferredStartLegend"),
                    values.preferredStart
                      ? t(`terms.${values.preferredStart}`)
                      : "",
                    2,
                  ],
                  [t("message"), values.message || t("empty"), 2],
                ]}
                onEdit={goTo}
                editLabel={t("edit")}
              />
            </div>
            <Checkbox
              {...register("consent")}
              id={fieldId("consent")}
              label={t("consent")}
              error={errors.consent?.message}
            />
          </>
        )}
      </div>

      <Honeypot ref={honeypotRef} />

      {submitError && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border-2 border-brand-700 bg-brand-50 px-5 py-4 font-medium text-ink-900"
        >
          {te(submitError)}
        </p>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="btn-press inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink/15 px-6 font-semibold hover:border-ink/40"
          >
            {t("back")}
          </button>
        ) : (
          <span />
        )}
        {step < TOTAL - 1 ? (
          <button
            type="button"
            onClick={next}
            className="btn-press inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 font-semibold text-accent-ink hover:bg-accent-hover"
          >
            {t("next")}
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            aria-disabled={isSubmitting}
            className="btn-press inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 font-semibold text-accent-ink hover:bg-accent-hover disabled:opacity-70"
          >
            {isSubmitting ? t("sending") : t("submit")}
          </button>
        )}
      </div>
    </form>
  );
}

function fieldId(field: string) {
  return `enrol-${field}`;
}

function SummaryList({
  rows,
  onEdit,
  editLabel,
}: {
  rows: ([string, string] | [string, string, number])[];
  onEdit?: (step: number) => void;
  editLabel?: string;
}) {
  return (
    <dl className="mt-4 divide-y divide-line rounded-2xl bg-surface-alt/60 ring-1 ring-line">
      {rows.map(([label, value, editStep]) => (
        <div
          key={label}
          className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-6"
        >
          <dt className="text-sm text-ink-muted sm:w-48 sm:shrink-0">
            {label}
          </dt>
          <dd className="flex-1 font-medium break-words">{value}</dd>
          {onEdit && editStep !== undefined && (
            <dd>
              <button
                type="button"
                onClick={() => onEdit(editStep)}
                className="link-draw text-sm font-semibold text-link"
              >
                {editLabel}
                <span className="sr-only">: {label}</span>
              </button>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
