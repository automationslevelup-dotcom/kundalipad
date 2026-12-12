import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoButton } from "@/components/DemoButton";
import { MockScreen } from "@/components/MockScreen";
import { featureMocks } from "@/components/mocks";
import { Section } from "@/components/Section";
import { features } from "@/content/site";
import { FeatureText } from "./FeatureText";

export const dynamicParams = false;
export const generateStaticParams = () => features.map((f) => ({ slug: f.slug }));
type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props["params"]) => { const { slug } = await p; return features.find((f) => f.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = await find(params);
  if (!f) return {};
  return { title: f.seoTitle, description: f.summary.en, alternates: { canonical: `/features/${f.slug}` } };
}

export default async function FeaturePage({ params }: Props) {
  const f = await find(params);
  if (!f) notFound();
  return (
    <>
      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div><FeatureText feature={f} /><div className="mt-6"><DemoButton from={`feature_${f.slug}`} className="btn-maroon" /></div></div>
          <MockScreen title={f.name.en}>{featureMocks[f.slug]}</MockScreen>
        </div>
      </Section>
      <Section tone="white" title="Other features">
        <ul className="flex flex-wrap gap-2">{features.filter((x) => x.slug !== f.slug).map((x) => <li key={x.slug}><Link className="btn-outline" href={`/features/${x.slug}`}>{x.name.en}</Link></li>)}</ul>
      </Section>
    </>
  );
}
