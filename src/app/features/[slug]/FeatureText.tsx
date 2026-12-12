"use client";
import { useLang } from "@/components/Lang";
import type { Feature } from "@/content/site";

export function FeatureText({ feature: f }: { feature: Feature }) {
  const { lang } = useLang();
  return (
    <div lang={lang}>
      <h1 className="text-4xl">{f.name[lang]}</h1>
      <p className="mt-4 text-lg">{f.summary[lang]}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5">{f.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
      <p className="mt-5" lang="en">{f.detail}</p>
    </div>
  );
}
