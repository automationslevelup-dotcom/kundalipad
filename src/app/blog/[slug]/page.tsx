import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Section } from "@/components/Section";
import { formatDate, getPost, getPosts } from "@/lib/blog";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/blog/${p.slug}` } };
}

export default async function Page({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <Section as="h1" title={p.title}>
      <article className="prose-kp max-w-2xl"><p className="text-sm">{formatDate(p.date)}</p><MDXRemote source={p.content} /></article>
    </Section>
  );
}
