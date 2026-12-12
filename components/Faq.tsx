"use client";
import { faqs } from "@/content/site";
import { useLang } from "./Lang";

export function Faq() {
  const { lang } = useLang();
  return (
    <div lang={lang} className="max-w-3xl space-y-3">
      {faqs.map((f) => (
        <details key={f.q.en} className="group rounded-xl border border-maroon/15 bg-white px-5">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 font-medium">{f.q[lang]}<span aria-hidden className="text-bronze group-open:rotate-45">＋</span></summary>
          <p className="pb-4 text-sm leading-relaxed">{f.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}
