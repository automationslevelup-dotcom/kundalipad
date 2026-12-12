import { json } from "@/lib/api";
import { safeEqual } from "@/lib/auth";
import { resetDemo } from "@/lib/demo-seed";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !safeEqual(req.headers.get("authorization") ?? "", `Bearer ${secret}`)) return json({ ok: false }, 401);
  try {
    await resetDemo();
    return json({ ok: true });
  } catch (e) {
    console.error("demo reset failed:", e);
    return json({ ok: false }, 500);
  }
}
