import { describe, expect, it } from "vitest";
import { contactSchema, waitlistSchema } from "@/lib/schemas";

const good = { name: "Asha", email: " Asha@Example.COM ", plan: "growth" };

describe("waitlistSchema", () => {
  it("normalises email", () => expect(waitlistSchema.parse(good).email).toBe("asha@example.com"));
  it("accepts an empty optional phone", () => expect(waitlistSchema.safeParse({ ...good, phone: "" }).success).toBe(true));
  it.each([{ email: "nope" }, { plan: "free" }, { name: "A" }, { phone: "abc" }])("rejects %o", (bad) =>
    expect(waitlistSchema.safeParse({ ...good, ...bad }).success).toBe(false));
});

describe("contactSchema", () => {
  const msg = { name: "Asha", email: "a@example.com", message: "I have a question." };
  it("accepts a valid message", () => expect(contactSchema.safeParse(msg).success).toBe(true));
  it.each([{ message: "short" }, { message: "x".repeat(4001) }, { email: "" }])("rejects invalid input %#", (bad) =>
    expect(contactSchema.safeParse({ ...msg, ...bad }).success).toBe(false));
});
