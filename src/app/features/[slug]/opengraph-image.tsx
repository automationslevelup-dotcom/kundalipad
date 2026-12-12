import { features } from "@/content/site";
import { og, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "KundaliPad feature";
export const generateStaticParams = () => features.map((f) => ({ slug: f.slug }));
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return og(features.find((f) => f.slug === slug)?.name.en ?? "KundaliPad");
}
