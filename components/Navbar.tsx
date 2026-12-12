"use client";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/content/site";
import { DemoButton } from "./DemoButton";
import { LangToggle } from "./Lang";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const links = nav.map((n) => <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block py-2 hover:text-gold">{n.label}</Link></li>);
  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-maroon text-cream" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div aria-hidden className="progress" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link href="/" className="font-display text-xl text-gold">KundaliPad</Link>
        <ul className="hidden gap-6 text-sm lg:flex">{links}</ul>
        <div className="flex items-center gap-2">
          <LangToggle />
          <DemoButton from="navbar" className="btn-gold max-sm:hidden" />
          <button type="button" className="min-h-11 min-w-11 rounded-lg border border-gold/50 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-gold/30 px-4 pb-4 lg:hidden">
          <ul className="text-sm">{links}</ul>
          <div onClick={() => setOpen(false)}><DemoButton from="mobile_menu" className="btn-gold mt-2 w-full" /></div>
        </div>
      )}
    </header>
  );
}
