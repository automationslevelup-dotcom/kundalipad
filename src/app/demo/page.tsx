import type { Metadata } from "next";
import { DemoButton } from "@/components/DemoButton";
import { Hotspots } from "@/components/Hotspots";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Demo", description: "Try KundaliPad with fake sample data.", alternates: { canonical: "/demo" } };

export default function Demo() {
  return (
    <Section as="h1" title="KundaliPad demo" intro="A separate read-only account with fake records, reset every night. Please don't enter real client details.">
      <p className="mb-8"><DemoButton live from="demo_page" className="btn-maroon">Open live demo</DemoButton></p>
      <Hotspots />
    </Section>
  );
}
