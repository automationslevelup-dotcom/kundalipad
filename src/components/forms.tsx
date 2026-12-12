"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import type { z } from "zod";
import { track } from "@/lib/analytics";
import { contactSchema, waitlistSchema } from "@/lib/schemas";

function Form({ endpoint, schema, submit, children, onSuccess }: { endpoint: string; schema: z.ZodType; submit: string; children: ReactNode; onSuccess?: () => void }) {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; msg?: string }>({});
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const check = schema.safeParse(data);
    if (!check.success) return setState({ ok: false, msg: check.error.issues[0]?.message });
    setState({ busy: true });
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = (await res.json()) as { ok: boolean; message?: string; error?: string };
      setState({ ok: body.ok, msg: body.ok ? body.message : body.error });
      if (body.ok) { form.reset(); onSuccess?.(); }
    } catch {
      setState({ ok: false, msg: "Network error. Please try again." });
    }
  }
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3 text-sm">
      {children}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" disabled={state.busy} className="btn-maroon disabled:opacity-60">{state.busy ? "Sending…" : submit}</button>
      <p role="status" className={state.ok ? "text-green-800" : "text-red-800"}>{state.msg}</p>
    </form>
  );
}

const Input = ({ label, name, type = "text", autoComplete }: { label: string; name: string; type?: string; autoComplete?: string }) => (
  <label>{label}<input className="input" name={name} type={type} autoComplete={autoComplete} /></label>
);

export function WaitlistForm({ plan }: { plan: "growth" | "unlimited" }) {
  return (
    <Form endpoint="/api/waitlist" schema={waitlistSchema} submit="Join waitlist" onSuccess={() => track("waitlist_signup", { plan })}>
      <input type="hidden" name="plan" value={plan} />
      <Input label="Name" name="name" autoComplete="name" />
      <Input label="Email" name="email" type="email" autoComplete="email" />
      <Input label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <p className="text-xs opacity-75">We use these details to tell you when the plan opens. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
    </Form>
  );
}

export function ContactForm() {
  return (
    <Form endpoint="/api/contact" schema={contactSchema} submit="Send message">
      <Input label="Name" name="name" autoComplete="name" />
      <Input label="Email" name="email" type="email" autoComplete="email" />
      <label>Message<textarea className="input" name="message" rows={5} /></label>
    </Form>
  );
}
