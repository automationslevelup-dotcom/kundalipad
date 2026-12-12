import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { Section } from "@/components/Section";
import { Todo } from "@/components/Todo";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Support", description: "Contact KundaliPad support.", alternates: { canonical: "/support" } };

export default function Support() {
  return (
    <Section as="h1" title="Support" intro="Send us a question about the product, the demo or your details.">
      <div className="max-w-xl">
        <p className="mb-6">Email: {SITE.supportEmail ? <a className="underline" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> : <Todo>set NEXT_PUBLIC_SUPPORT_EMAIL</Todo>}</p>
        <div className="card"><ContactForm /></div>
      </div>
    </Section>
  );
}
