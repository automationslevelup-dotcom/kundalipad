import type { ReactNode } from "react";
import { Section } from "./Section";
import { Todo } from "./Todo";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section as="h1" title={title}>
      <div className="prose-kp max-w-3xl">
        <p><Todo>legal review, then add effective date, legal entity name and registered address</Todo></p>
        {children}
        <h2>Contact</h2>
        <p>Reach us through the <a href="/support">support page</a>.</p>
      </div>
    </Section>
  );
}
