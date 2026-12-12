"use client";
import { useState } from "react";
import { plans } from "@/content/site";
import { track } from "@/lib/analytics";
import { DemoButton } from "./DemoButton";
import { WaitlistForm } from "./forms";
import { Todo } from "./Todo";

export function Pricing() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid items-start gap-6 md:grid-cols-3">
      {plans.map((p) => (
        <div key={p.id} className="card">
          <h3 className="text-2xl">{p.name}</h3>
          <p className="mt-3"><span className="font-display text-4xl">{p.price}</span>{p.period}</p>
          <ul className="mt-4 list-disc pl-5 text-sm">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          {p.todo && <p className="mt-3"><Todo>{p.todo}</Todo></p>}
          <div className="mt-6">
            {p.id === "free" ? <DemoButton from="pricing" className="btn-maroon w-full" /> : (
              <>
                <p className="mb-2 inline-block rounded-full bg-maroon px-3 py-1 text-xs text-gold">Coming soon</p>
                {open === p.id ? <WaitlistForm plan={p.id} /> : (
                  <button type="button" className="btn-outline w-full" onClick={() => { setOpen(p.id); track("waitlist_click", { plan: p.id }); }}>Join the {p.name} waitlist</button>
                )}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
