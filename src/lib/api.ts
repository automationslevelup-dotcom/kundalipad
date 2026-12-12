import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { clientIp, rateLimit } from "./rate-limit";

export const json = (body: object, status = 200) => NextResponse.json(body, { status });

interface FormOptions<T> { scope: string; limit: number; schema: z.ZodType<T>; handle: (data: T) => Promise<string> }

/** Shared pipeline: rate limit, parse, validate, honeypot, handle. */
export async function handleForm<T extends { website?: string }>(req: Request, o: FormOptions<T>) {
  try {
    if (!(await rateLimit(o.scope, clientIp(req), o.limit, 10 * 60_000))) {
      return json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, 429);
    }
    const raw = await req.text();
    if (raw.length > 10_000) return json({ ok: false, error: "Request too large." }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ ok: false, error: "Invalid request." }, 400); }
    const parsed = o.schema.safeParse(body);
    if (!parsed.success) return json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." }, 400);
    // Bots fill the hidden field: pretend success, store nothing.
    if (parsed.data.website) return json({ ok: true, message: "Thank you." });
    return json({ ok: true, message: await o.handle(parsed.data) });
  } catch (e) {
    console.error(`${o.scope} failed:`, e);
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }
}
