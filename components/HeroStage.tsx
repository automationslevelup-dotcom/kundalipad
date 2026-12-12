"use client";
import { useEffect, useState, type PointerEvent } from "react";

const rashi = ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"];
const grahas: [number, number, string][] = [[100, 52, "सू"], [46, 32, "चं"], [32, 106, "मं"], [100, 160, "गु"], [158, 172, "बु"], [168, 100, "श"], [152, 30, "शु"]];
const upay = ["गुरुवार को पीली वस्तु का दान", "गुरु मंत्र जाप", "पुखराज, 5.25 रत्ती, सोना"];
const NAME = "आरव शर्मा";
const LAST = 4;

/** Writes a sample prescription on a loop: name, chart, remedies, send. */
export function HeroStage() {
  const [step, setStep] = useState(LAST);
  const [typed, setTyped] = useState(NAME.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    const tick = () => {
      t = (t + 1) % 90;
      setTyped(Math.min(t, NAME.length));
      setStep(t < 12 ? 0 : t < 30 ? 1 : t < 46 ? 2 : t < 58 ? 3 : LAST);
    };
    tick();
    const id = setInterval(tick, 130);
    return () => clearInterval(id);
  }, []);
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
  };
  const reset = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };

  return (
    <div className="relative mx-auto w-full max-w-md" onPointerMove={tilt} onPointerLeave={reset} role="img" aria-label="Sample prescription: a Kundali is drawn, upay and ratna are added, and the PDF is shared">
      <svg aria-hidden viewBox="0 0 400 400" className="spin-slow pointer-events-none absolute top-1/2 left-1/2 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-30">
        <g fill="none" stroke="currentColor"><circle cx="200" cy="200" r="198" /><circle cx="200" cy="200" r="166" /><circle cx="200" cy="200" r="190" strokeDasharray="2 8" /></g>
        {rashi.map((r, i) => <g key={r} transform={`rotate(${i * 30} 200 200)`}><path d="M200 2V34" stroke="currentColor" /><text x="200" y="23" transform="rotate(15 200 200)" textAnchor="middle" fontSize="13" fill="currentColor">{r}</text></g>)}
      </svg>
      <div aria-hidden className="tilt relative rounded-3xl border-2 border-gold bg-cream p-5 text-maroon shadow-2xl">
        <div className="flex items-baseline justify-between border-b border-maroon/20 pb-2"><p className="font-display text-lg">ज्योतिष पर्चा</p><p className="text-xs opacity-60">Sample</p></div>
        <p className="mt-3 h-6 font-semibold">{NAME.slice(0, typed)}<span className="caret" /></p>
        <p className="text-xs opacity-70">01 जनवरी 1990, सुबह 06:00, जयपुर</p>
        <svg key={step > 0 ? "on" : "off"} viewBox="0 0 200 200" className={`mx-auto my-3 w-48 ${step > 0 ? "" : "invisible"}`}>
          <path className="draw" pathLength="1" d="M2 2H198V198H2Z M2 2L198 198 M198 2L2 198 M100 2L198 100L100 198L2 100Z" fill="none" stroke="#7a5714" strokeWidth="1.5" />
          {grahas.map(([x, y, g], i) => <text key={g} className="pop" style={{ animationDelay: `${0.8 + i * 0.18}s` }} x={x} y={y} textAnchor="middle" fontSize="13" fontWeight="600" fill="#8a2121">{g}</text>)}
        </svg>
        <ul className="min-h-28 space-y-2 text-xs">
          {upay.map((u, i) => <li key={u} className={`rounded-lg bg-gold/25 px-3 py-2 transition-all duration-500 ${step > 1 && (i < 2 || step > 2) ? "" : "translate-x-6 opacity-0"}`} style={{ transitionDelay: `${i * 150}ms` }}>✓ {u}</li>)}
        </ul>
        <div className={`mt-3 rounded-full bg-crimson py-2 text-center text-sm font-semibold text-cream transition-all duration-500 ${step === LAST ? "scale-100" : "scale-90 opacity-30"}`}>{step === LAST ? "PDF तैयार — WhatsApp पर भेजें" : "पर्चा बन रहा है…"}</div>
      </div>
    </div>
  );
}
