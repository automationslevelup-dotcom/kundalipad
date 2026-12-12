"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { SITE } from "@/content/site";

/** Goes to the live demo when configured, otherwise to /demo. */
export function DemoButton({ children = "Try the demo", className = "btn-gold", from, live = false }: { children?: ReactNode; className?: string; from: string; live?: boolean }) {
  const onClick = () => track("demo_click", { from });
  if (live && SITE.demoUrl) return <a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>{children}</a>;
  if (live) return <span className="btn border border-dashed border-current" aria-disabled="true">TODO: set NEXT_PUBLIC_DEMO_URL</span>;
  return <Link href="/#demo" className={className} onClick={onClick}>{children}</Link>;
}
