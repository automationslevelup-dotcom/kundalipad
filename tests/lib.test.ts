import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { isAdmin } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import { addToWaitlist, listWaitlist } from "@/lib/db";
import { resetDemo } from "@/lib/demo-seed";

afterEach(() => vi.unstubAllEnvs());

it("dedupes the waitlist, including concurrent requests", async () => {
  vi.stubEnv("MONGODB_URI", "");
  vi.stubEnv("DATA_DIR", mkdtempSync(path.join(tmpdir(), "kp-")));
  const entry = { email: "a@example.com", name: "Asha", plan: "growth" as const, createdAt: "2026-01-01" };
  expect((await Promise.all([addToWaitlist(entry), addToWaitlist(entry)])).sort()).toEqual([false, true]);
  expect(await listWaitlist()).toHaveLength(1);
});

it("neutralises CSV formulas and escapes quotes", () => {
  expect(toCsv([{ a: "=1+1", b: 'say "hi"' }], ["a", "b"])).toBe(`"a","b"\r\n"'=1+1","say ""hi"""`);
});

describe("admin auth", () => {
  const header = (s: string) => `Basic ${Buffer.from(s).toString("base64")}`;
  it("fails closed without a strong password", () => {
    vi.stubEnv("ADMIN_PASSWORD", "short");
    expect(isAdmin(header("admin:short"))).toBe(false);
  });
  it("accepts only the right credentials", () => {
    vi.stubEnv("ADMIN_PASSWORD", "a-long-test-password");
    expect(isAdmin(header("admin:a-long-test-password"))).toBe(true);
    expect(isAdmin(header("admin:wrong-password-here"))).toBe(false);
    expect(isAdmin(null)).toBe(false);
  });
});

it("refuses to reset a non-demo database", async () => {
  vi.stubEnv("DEMO_MONGODB_URI", "mongodb://localhost:1");
  vi.stubEnv("DEMO_MONGODB_DB", "production");
  await expect(resetDemo()).rejects.toThrow(/demo/);
});
