"use client";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { SITE } from "@/content/site";

/** Every demo link goes to the live prescription pad. */
export function DemoButton({ children = "Try the demo", className = "btn-gold", from }: { children?: ReactNode; className?: string; from: string }) {
  return <a href={SITE.demoUrl} className={className} onClick={() => track("demo_click", { from })}>{children}</a>;
}
