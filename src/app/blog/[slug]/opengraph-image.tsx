import { getPost, getPosts } from "@/lib/blog";
import { og, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "KundaliPad blog";
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return og(getPost((await params).slug)?.title ?? "KundaliPad");
}
