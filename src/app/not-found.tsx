import Link from "next/link";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section as="h1" title="This page is not in the pad" intro="The address may be wrong, or the page has moved.">
      <div className="flex gap-3"><Link href="/" className="btn-maroon">Go home</Link><Link href="/support" className="btn-outline">Contact support</Link></div>
    </Section>
  );
}
