import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Todo } from "@/components/Todo";

export const metadata: Metadata = { title: "Changelog", description: "What has changed in KundaliPad.", alternates: { canonical: "/changelog" } };

export default function Changelog() {
  return (
    <Section as="h1" title="Changelog">
      <article className="card max-w-2xl">
        <h2 className="text-2xl">New website</h2>
        <p className="mt-2"><Todo>launch date</Todo></p>
        <p className="mt-3">Feature pages, demo walkthrough, pricing and waitlist.</p>
        <p className="mt-3"><Todo>add real product releases with dates</Todo></p>
      </article>
    </Section>
  );
}
