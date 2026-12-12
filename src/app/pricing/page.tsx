import type { Metadata } from "next";
import { Pricing } from "@/components/Pricing";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Pricing", description: "KundaliPad plans: Free ₹0, Growth ₹1,499/month and Unlimited ₹2,499/month (paid plans coming soon).", alternates: { canonical: "/pricing" } };

export default function Page() {
  return <Section as="h1" title="Pricing" intro="Paid plans are not on sale yet. Join a waitlist to hear when they open."><Pricing /></Section>;
}
