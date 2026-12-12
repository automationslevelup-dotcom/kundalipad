"use client";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { features } from "@/content/site";
import { useLang } from "./Lang";
import { MockScreen } from "./MockScreen";
import { featureMocks } from "./mocks";

export function FeatureTabs() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const n = features.length;
    const next = e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div lang={lang}>
      <div role="tablist" aria-label="Features" onKeyDown={onKey} className="flex gap-2 overflow-x-auto p-1 pb-3 lg:flex-wrap">
        {features.map((f, i) => (
          <button key={f.slug} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${f.slug}`} aria-controls={`panel-${f.slug}`}
            aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
            className="min-h-11 shrink-0 rounded-full border border-maroon/25 px-4 text-sm aria-selected:border-maroon aria-selected:bg-maroon aria-selected:text-cream">
            {f.name[lang]}
          </button>
        ))}
      </div>
      {features.map((f, i) => (
        <div key={f.slug} role="tabpanel" id={`panel-${f.slug}`} aria-labelledby={`tab-${f.slug}`} hidden={i !== active} className="mt-6">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-2xl">{f.name[lang]}</h3>
              <p className="mt-3">{f.summary[lang]}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5">{f.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
              <Link href={`/features/${f.slug}`} className="mt-5 inline-block font-semibold text-bronze underline">{lang === "hi" ? `${f.name.hi} के बारे में और पढ़ें` : `More about ${f.name.en}`}</Link>
            </div>
            <MockScreen title={f.name.en}>{featureMocks[f.slug]}</MockScreen>
          </div>
        </div>
      ))}
    </div>
  );
}
