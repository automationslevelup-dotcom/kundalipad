import type { Metadata } from "next";
import { DemoButton } from "@/components/DemoButton";
import { Faq } from "@/components/Faq";
import { FeatureTabs } from "@/components/FeatureTabs";
import { Hero } from "@/components/Hero";
import { Hotspots } from "@/components/Hotspots";
import { Marquee } from "@/components/Marquee";
import { Pricing } from "@/components/Pricing";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { Todo } from "@/components/Todo";
import { comingSoon } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Section id="how" title="Five steps from birth details to saved history"><Steps /></Section>
      <Section id="features" tone="white" title="What is on the pad today"><FeatureTabs /></Section>
      <Section id="coming-soon" tone="maroon" title="Coming soon" intro="These are not available yet.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {comingSoon.map((c) => (
            <li key={c} className="rounded-xl border border-dashed border-gold/60 p-5">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6 text-gold" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              <p className="mt-3 font-medium">{c}</p><p className="text-xs opacity-75">Locked for now</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="demo" title="See it before you decide" intro="The live demo is a separate read-only account with fake records that reset every night.">
        <p className="mb-8"><DemoButton live from="home_demo" className="btn-maroon">Open live demo</DemoButton></p>
        <Hotspots />
      </Section>
      {/* TODO: add testimonials only once real astrologers give written permission. */}
      <Section tone="white" title="From astrologers"><Todo>Add real testimonials with written permission, or delete this section</Todo></Section>
      <Section id="pricing" title="Pricing" intro="Free to start. Paid plans are coming soon."><Pricing /></Section>
      <Section id="faq" tone="white" title="Questions"><Faq /></Section>
      <Section tone="maroon" title="Put your next prescription on the pad" intro="Look around the demo with sample data first.">
        <div className="flex flex-wrap gap-3"><DemoButton from="final_cta" /><a href="#pricing" className="btn-outline">See pricing</a></div>
      </Section>
    </>
  );
}
