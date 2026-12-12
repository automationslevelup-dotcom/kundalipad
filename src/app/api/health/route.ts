import { json } from "@/lib/api";
import { getDb, storageMode } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const storage = storageMode();
    if (storage === "mongodb") await (await getDb()).command({ ping: 1 });
    return json({ ok: true, storage, time: new Date().toISOString() });
  } catch (e) {
    console.error("health:", e);
    return json({ ok: false }, 503);
  }
}
