"use client";
import { hero } from "@/content/site";
import { DemoButton } from "./DemoButton";
import { HeroStage } from "./HeroStage";
import { T } from "./Lang";

export function Hero() {
  return (
    <section className="night relative overflow-hidden px-4 py-16 text-cream sm:py-24">
      <div aria-hidden className="stars" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="enter">
          <p className="text-sm text-gold"><T text={hero.eyebrow} /></p>
          <h1 className="gold-text mt-3 text-4xl leading-tight sm:text-6xl sm:leading-[1.12]"><T text={hero.title} /></h1>
          <p className="mt-6 max-w-xl opacity-85"><T text={hero.body} /></p>
          <div className="mt-9 flex flex-wrap gap-3">
            <DemoButton from="hero" className="btn-gold shine"><T text={hero.demo} /></DemoButton>
            <a href="#how" className="btn-outline text-cream"><T text={hero.how} /></a>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
