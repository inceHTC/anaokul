import type { z } from "zod";
import { isDemoMode } from "@/lib/env";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

export const HONEYPOT_FIELD = "website";

export type FormResponse =
  | { ok: true; demo: boolean }
  | { ok: false; error: "invalid_json" | "rate_limited" | "server_error" }
  | { ok: false; error: "validation"; fieldErrors: Record<string, string[]> };

const json = (body: FormResponse, init?: ResponseInit) =>
  Response.json(body, init);

/**
 * Form uçları için ortak akış:
 * 1. IP başına hız sınırı (dakikada 5) → 429
 * 2. JSON gövde → değilse 400
 * 3. Honeypot doluysa sessizce 200 (kayıt yok)
 * 4. zod doğrulaması → alan bazlı 400
 * 5. onValid() → 200, hata olursa 500
 */
export function createFormHandler<S extends z.ZodType>(
  schema: S,
  onValid: (data: z.output<S>) => Promise<void>,
) {
  const limiter = createRateLimiter({ limit: 5, windowMs: 60_000 });

  return async function POST(request: Request): Promise<Response> {
    const limit = limiter(clientIp(request));
    if (!limit.ok) {
      return json(
        { ok: false, error: "rate_limited" },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "invalid_json" }, { status: 400 });
    }

    if (
      typeof body === "object" &&
      body !== null &&
      HONEYPOT_FIELD in body &&
      typeof (body as Record<string, unknown>)[HONEYPOT_FIELD] === "string" &&
      (body as Record<string, string>)[HONEYPOT_FIELD].trim() !== ""
    ) {
      // Bot: başarılıymış gibi davran, hiçbir şey yapma.
      return json({ ok: true, demo: isDemoMode });
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".") || "_form";
        (fieldErrors[key] ??= []).push(issue.message);
      }
      return json(
        { ok: false, error: "validation", fieldErrors },
        { status: 400 },
      );
    }

    try {
      await onValid(parsed.data);
      return json({ ok: true, demo: isDemoMode });
    } catch {
      return json({ ok: false, error: "server_error" }, { status: 500 });
    }
  };
}
