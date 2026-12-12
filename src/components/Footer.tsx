import Link from "next/link";
import { features } from "@/content/site";

const groups = [
  { title: "Product", links: [["Demo", "/demo"], ["Pricing", "/pricing"], ["Changelog", "/changelog"], ["Blog", "/blog"]] },
  { title: "Features", links: features.map((f) => [f.name.en, `/features/${f.slug}`]) },
  { title: "Help and legal", links: [["Support", "/support"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Refunds", "/refund"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-maroon px-4 py-12 text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div><p className="font-display text-xl text-gold">KundaliPad</p><p className="mt-2 text-sm opacity-80">Practice and prescription software for Vedic astrologers.</p></div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <p className="font-semibold text-gold">{g.title}</p>
            <ul className="mt-3 space-y-2 text-sm">{g.links.map(([l, h]) => <li key={h}><Link href={h!} className="hover:underline">{l}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs opacity-70">© {new Date().getFullYear()} KundaliPad</p>
    </footer>
  );
}
