"use client";

import { forwardRef, useId } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/* ─── Ortak sınıflar ─────────────────────────────────────── */

const control =
  "block w-full rounded-2xl border-2 bg-surface px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-muted/70 focus:outline-none focus-visible:border-[var(--focus)] focus-visible:outline-none";

const controlState = (invalid: boolean) =>
  invalid ? "border-brand-700 bg-brand-50" : "border-line hover:border-ink/25";

/* ─── Yardımcılar ────────────────────────────────────────── */

export function useFieldIds(name: string, explicitId?: string) {
  const base = useId();
  const input = explicitId ?? `${name}-${base}`;
  return { input, hint: `${input}-hint`, error: `${input}-error` };
}

function describedBy(
  ids: { hint: string; error: string },
  hint?: string,
  error?: string,
) {
  return (
    [hint ? ids.hint : null, error ? ids.error : null]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  const t = useTranslations("forms");
  return (
    <label htmlFor={htmlFor} className="block font-semibold text-ink">
      {children}
      {optional && (
        <span className="ml-2 text-sm font-normal text-ink-muted">
          ({t("optional")})
        </span>
      )}
    </label>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  const t = useTranslations("forms.errors");
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-2 text-sm font-medium text-brand-700"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0"
      >
        <circle cx="10" cy="10" r="8.5" fill="currentColor" />
        <path
          d="M10 5.5v5.5M10 13.6v.4"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {t.has(message) ? t(message) : message}
    </p>
  );
}

/* ─── Metin alanı ────────────────────────────────────────── */

type TextFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    { name, label, hint, error, optional, className, id, ...props },
    ref,
  ) {
    const ids = useFieldIds(name, id);
    return (
      <div className={className}>
        <Label htmlFor={ids.input} optional={optional}>
          {label}
        </Label>
        {hint && (
          <p id={ids.hint} className="mt-1 text-sm text-ink-muted">
            {hint}
          </p>
        )}
        <input
          ref={ref}
          id={ids.input}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, hint, error)}
          aria-required={optional ? undefined : true}
          className={cn(control, controlState(!!error), "mt-2 min-h-12")}
          {...props}
        />
        <FieldError id={ids.error} message={error} />
      </div>
    );
  },
);

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    { name, label, hint, error, optional, className, id, ...props },
    ref,
  ) {
    const ids = useFieldIds(name, id);
    return (
      <div className={className}>
        <Label htmlFor={ids.input} optional={optional}>
          {label}
        </Label>
        {hint && (
          <p id={ids.hint} className="mt-1 text-sm text-ink-muted">
            {hint}
          </p>
        )}
        <textarea
          ref={ref}
          id={ids.input}
          name={name}
          rows={5}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, hint, error)}
          aria-required={optional ? undefined : true}
          className={cn(control, controlState(!!error), "mt-2 resize-y")}
          {...props}
        />
        <FieldError id={ids.error} message={error} />
      </div>
    );
  },
);

/* ─── Seçenek grubu (radio) ──────────────────────────────── */

export function ChoiceGroup({
  name,
  legend,
  error,
  children,
  className,
  columns = "sm:grid-cols-3",
}: {
  name: string;
  legend: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
  columns?: string;
}) {
  const ids = useFieldIds(name);
  return (
    <fieldset
      aria-describedby={error ? ids.error : undefined}
      aria-invalid={error ? true : undefined}
      className={className}
    >
      <legend className="font-semibold text-ink">{legend}</legend>
      <div className={cn("mt-3 grid gap-3", columns)}>{children}</div>
      <FieldError id={ids.error} message={error} />
    </fieldset>
  );
}

type ChoiceProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  description?: string;
  invalid?: boolean;
};

export const Choice = forwardRef<HTMLInputElement, ChoiceProps>(function Choice(
  { label, description, invalid, className, ...props },
  ref,
) {
  return (
    <label
      className={cn(
        "relative flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border-2 bg-surface p-4 transition-colors",
        "has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]",
        invalid ? "border-brand-700" : "border-line hover:border-ink/25",
        className,
      )}
    >
      <input
        ref={ref}
        type="radio"
        className="mt-1 size-5 shrink-0 accent-[var(--accent)] focus:outline-none"
        {...props}
      />
      <span>
        <span className="block font-semibold">{label}</span>
        {description && (
          <span className="mt-0.5 block text-sm text-ink-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  );
});

/* ─── Onay kutusu ────────────────────────────────────────── */

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  error?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ name, label, error, className, id, ...props }, ref) {
    const ids = useFieldIds(name, id);
    return (
      <div className={className}>
        <div className="flex items-start gap-3">
          <input
            ref={ref}
            id={ids.input}
            name={name}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? ids.error : undefined}
            aria-required
            className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]"
            {...props}
          />
          <label htmlFor={ids.input} className="leading-relaxed">
            {label}
          </label>
        </div>
        <FieldError id={ids.error} message={error} />
      </div>
    );
  },
);

/* ─── Honeypot ───────────────────────────────────────────── */

/** Görünmez tuzak alanı: insanlar görmez, botlar doldurur. */
export const Honeypot = forwardRef<HTMLInputElement>(function Honeypot(_, ref) {
  const t = useTranslations("forms");
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label>
        {t("honeypot")}
        <input
          ref={ref}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </label>
    </div>
  );
});

/* ─── Hata özeti ─────────────────────────────────────────── */

export const ErrorSummary = forwardRef<
  HTMLDivElement,
  { errors: { id: string; message: string }[] }
>(function ErrorSummary({ errors }, ref) {
  const t = useTranslations("forms.errors");
  if (errors.length === 0) return null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="rounded-2xl border-2 border-brand-700 bg-brand-50 p-5 text-ink-900 focus:outline-none"
    >
      <p className="font-semibold">
        {t("summaryTitle", { count: errors.length })}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {errors.map((e) => (
          <li key={e.id}>
            <a href={`#${e.id}`} className="underline underline-offset-2">
              {t.has(e.message) ? t(e.message) : e.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});

/** API'ye JSON gönderir; ağ hatasını ayrı bir sonuç olarak döner. */
export async function postJson(url: string, body: unknown) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => null)) as unknown;
    return { status: res.status, data };
  } catch {
    return { status: 0, data: null };
  }
}
