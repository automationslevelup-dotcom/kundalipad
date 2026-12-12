import type { ReactNode } from "react";

export function MockScreen({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-gold/50 bg-white text-maroon shadow-xl ${className}`}>
      <figcaption className="flex items-center justify-between gap-2 bg-maroon px-4 py-2 text-xs text-cream">
        <span className="font-semibold">{title}</span>
        <span className="rounded-full bg-gold px-2 py-0.5 font-semibold text-maroon">Sample data</span>
      </figcaption>
      <div className="p-4 text-xs">{children}</div>
    </figure>
  );
}
