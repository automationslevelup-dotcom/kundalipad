import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listContacts, listWaitlist } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

function Table({ title, type, columns, rows }: { title: string; type: string; columns: string[]; rows: object[] }) {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl">{title} ({rows.length})</h2>
        <a className="btn btn-outline" href={`/admin/export?type=${type}`} download>Export CSV</a>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border border-maroon/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead><tr>{columns.map((c) => <th key={c} className="p-3">{c}</th>)}</tr></thead>
          <tbody>
            {rows.slice(0, 200).map((r, i) => (
              <tr key={i} className="border-t border-maroon/10 align-top">
                {columns.map((c) => <td key={c} className="max-w-md p-3 break-words">{String((r as Record<string, unknown>)[c] ?? "")}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-4 text-sm">No entries yet.</p>}
      </div>
    </section>
  );
}

export default async function Admin() {
  if (!isAdmin((await headers()).get("authorization"))) notFound();
  const [waitlist, contacts] = await Promise.all([listWaitlist(), listContacts()]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl">Admin</h1>
      <p className="mt-2 text-sm">Shows the latest 200 rows; CSV export includes all.</p>
      <Table title="Waitlist" type="waitlist" columns={["createdAt", "name", "email", "phone", "plan"]} rows={waitlist} />
      <Table title="Contact messages" type="contact" columns={["createdAt", "name", "email", "message"]} rows={contacts} />
    </div>
  );
}
