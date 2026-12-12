import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "Blog", description: "Practical notes for running an astrology practice.", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <Section as="h1" title="Blog" intro="Practical notes for running an astrology practice.">
      <ul className="grid gap-6 md:grid-cols-3">
        {getPosts().map((p) => (
          <li key={p.slug} className="card">
            <p className="text-xs">{formatDate(p.date)}</p>
            <h2 className="mt-2 text-xl"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2>
            <p className="mt-2 text-sm">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
