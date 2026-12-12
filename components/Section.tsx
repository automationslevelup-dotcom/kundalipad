import type { ReactNode } from "react";

interface Props { id?: string; title?: ReactNode; intro?: ReactNode; tone?: "cream" | "white" | "maroon"; children: ReactNode; as?: "h1" | "h2"; className?: string }

const tones = { cream: "bg-cream", white: "bg-white", maroon: "bg-maroon text-cream" };

export function Section({ id, title, intro, tone = "cream", children, as: H = "h2", className = "" }: Props) {
  return (
    <section id={id} className={`${tones[tone]} px-4 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {title && <H data-title className="max-w-3xl text-3xl sm:text-4xl">{title}</H>}
        {intro && <p className="mt-4 max-w-2xl opacity-85">{intro}</p>}
        <div className={title ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}
