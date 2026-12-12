import "server-only";
import { createHash } from "node:crypto";
import { getDb, storageMode } from "./db";

const memory = new Map<string, { count: number; reset: number }>();

/** Fixed window. Shared across instances via MongoDB; in-memory in dev. */
export async function rateLimit(scope: string, ip: string, limit: number, windowMs: number): Promise<boolean> {
  const window = Math.floor(Date.now() / windowMs);
  const hash = createHash("sha256").update(`${process.env.RATE_LIMIT_SALT ?? "dev"}:${ip}`).digest("hex").slice(0, 32);
  const key = `${scope}:${hash}:${window}`;
  const reset = (window + 1) * windowMs;

  if (storageMode() === "mongodb") {
    const doc = await (await getDb()).collection<{ _id: string; count: number; expiresAt: Date }>("ratelimits")
      .findOneAndUpdate({ _id: key }, { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(reset) } }, { upsert: true, returnDocument: "after" });
    return (doc?.count ?? 1) <= limit;
  }
  for (const [k, v] of memory) if (v.reset < Date.now()) memory.delete(k);
  const hit = memory.get(key) ?? { count: 0, reset };
  hit.count += 1;
  memory.set(key, hit);
  return hit.count <= limit;
}

export const clientIp = (req: Request) =>
  req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
