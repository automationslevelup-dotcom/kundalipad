import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface Post { slug: string; title: string; description: string; date: string; content: string }
const dir = path.join(process.cwd(), "content/blog");

export function getPosts(): Post[] {
  return readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((file) => {
    const { data, content } = matter(readFileSync(path.join(dir, file), "utf8"));
    return { slug: file.replace(/\.mdx$/, ""), title: String(data.title), description: String(data.description), date: String(data.date), content };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const formatDate = (d: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(d));
