"use client";
import { useState } from "react";
import { replaces } from "@/content/site";

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="replaces" className="border-y border-gold/40 py-6">
      <div className="mb-3 flex items-center justify-center gap-3">
        <h2 id="replaces" className="text-xl">Replaces</h2>
        <button type="button" onClick={() => setPaused(!paused)} className="rounded-full border border-maroon/30 px-3 py-1 text-xs motion-reduce:hidden">{paused ? "Play" : "Pause"}</button>
      </div>
      <div className="marquee overflow-hidden" data-paused={paused}>
        <div className="marquee-track flex">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className={`flex shrink-0 motion-reduce:flex-wrap motion-reduce:justify-center ${copy ? "marquee-copy" : ""}`}>
              {replaces.map((r) => <li key={r} className="mx-2 my-1 rounded-full border border-maroon/20 bg-white px-5 py-2 text-sm whitespace-nowrap">{r}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
