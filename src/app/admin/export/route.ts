import { isAdmin } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import { listContacts, listWaitlist } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin(req.headers.get("authorization"))) return new Response("Unauthorized", { status: 401 });
  const type = new URL(req.url).searchParams.get("type") === "contact" ? "contact" : "waitlist";
  const csv = type === "contact"
    ? toCsv(await listContacts(), ["createdAt", "name", "email", "message"])
    : toCsv(await listWaitlist(), ["createdAt", "name", "email", "phone", "plan"]);
  return new Response("﻿" + csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${type}.csv"`, "Cache-Control": "no-store" },
  });
}
