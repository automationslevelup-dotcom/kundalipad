import type { ReactNode } from "react";
import { Section } from "./Section";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section as="h1" title={title}>
      <div className="prose-kp max-w-3xl">
        <p>Effective 12 December 2026.</p>
        {children}
        <h2>Contact</h2>
        <p>Reach us through the <a href="/support">support page</a>.</p>
      </div>
    </Section>
  );
}
