"use client";
import { useState } from "react";
import { hotspots } from "@/content/site";
import { MockScreen } from "./MockScreen";
import { Dashboard } from "./mocks";

export function Hotspots() {
  const [i, setI] = useState(0);
  const spot = hotspots[i]!;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
      <MockScreen title="Walkthrough">
        <div className="pt-4">
          <Dashboard marks={hotspots.map((h, n) => (
            <button key={h.title} type="button" aria-pressed={n === i} aria-label={`Hotspot ${n + 1}: ${h.title}`} onClick={() => setI(n)}
              className="absolute -top-6 -right-3 z-10 size-8 rounded-full border-2 border-maroon bg-gold text-sm font-bold text-maroon shadow-lg aria-pressed:bg-maroon aria-pressed:text-gold">
              {n + 1}
            </button>
          ))} />
        </div>
      </MockScreen>
      <div className="card text-maroon" aria-live="polite">
        <p className="text-sm text-bronze">Step {i + 1} of {hotspots.length}</p>
        <h3 className="mt-1 text-2xl">{spot.title}</h3>
        <p className="mt-2">{spot.body}</p>
        <div className="mt-5 flex gap-2">
          <button type="button" className="btn-outline" onClick={() => setI((i + hotspots.length - 1) % hotspots.length)}>Previous</button>
          <button type="button" className="btn-maroon" onClick={() => setI((i + 1) % hotspots.length)}>Next</button>
        </div>
      </div>
    </div>
  );
}
