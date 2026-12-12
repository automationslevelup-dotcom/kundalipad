"use client";
import { hero } from "@/content/site";
import { DemoButton } from "./DemoButton";
import { T } from "./Lang";
import { MockScreen } from "./MockScreen";
import { Dashboard } from "./mocks";

export function Hero() {
  return (
    <section className="bg-maroon px-4 py-14 text-cream sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm text-gold"><T text={hero.eyebrow} /></p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl"><T text={hero.title} /></h1>
          <p className="mt-5 max-w-xl opacity-85"><T text={hero.body} /></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <DemoButton from="hero"><T text={hero.demo} /></DemoButton>
            <a href="#how" className="btn-outline text-cream"><T text={hero.how} /></a>
          </div>
        </div>
        <MockScreen title="KundaliPad dashboard"><Dashboard /></MockScreen>
      </div>
    </section>
  );
}
