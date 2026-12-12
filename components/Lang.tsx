"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { L, Lang } from "@/content/site";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "hi") set("hi"); } catch {}
  }, []);
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", l); } catch {} };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function T({ text }: { text: L }) {
  const { lang } = useLang();
  return <span lang={lang}>{text[lang]}</span>;
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language for hero, features and FAQ" className="flex rounded-full border border-gold/60 p-0.5 text-xs">
      {(["en", "hi"] as const).map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}
          className="min-h-8 rounded-full px-3 aria-pressed:bg-gold aria-pressed:text-maroon">
          {l === "en" ? "EN" : "हिन्दी"}
        </button>
      ))}
    </div>
  );
}
