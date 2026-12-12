"use client";
import { plans, SITE } from "@/content/site";
import { track } from "@/lib/analytics";
import { Reveal } from "./Reveal";

export function Pricing() {
  return (
    <div className="grid gap-6 pt-3 md:grid-cols-3">
      {plans.map((p, i) => (
        <Reveal key={p.id} delay={i * 130} className="h-full">
          <div className={`card lift relative flex h-full flex-col text-maroon ${p.best ? "best" : ""}`}>
            {p.best && <p className="absolute -top-3 left-6 rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-cream">Best value</p>}
            <h3 className="text-2xl">{p.name}</h3>
            <p className="text-sm opacity-75">{p.tagline}</p>
            <p className="mt-5 text-sm"><span className="font-display text-4xl">{p.price}</span> per month</p>
            <p className="text-sm font-semibold text-crimson">{p.bookings}</p>
            <ul className="mt-4 mb-6 space-y-2 text-sm">{p.points.map((x) => <li key={x} className="flex gap-2"><span aria-hidden>✓</span>{x}</li>)}</ul>
            <a href={SITE.demoUrl} className="btn-crimson shine mt-auto w-full" onClick={() => track("plan_click", { plan: p.id })}>Purchase plan</a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
