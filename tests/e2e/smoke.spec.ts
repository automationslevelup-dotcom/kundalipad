import { expect, test } from "@playwright/test";

test("smoke: home, language toggle, tabs, waitlist, 404, admin", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("birth details");

  await page.getByRole("button", { name: "हिन्दी" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("जन्म विवरण");
  await page.getByRole("button", { name: "EN", exact: true }).click();

  await page.getByRole("tab", { name: "Dasha" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("See the dasha periods");

  await page.getByRole("button", { name: "Join the Growth waitlist" }).click();
  await page.getByLabel("Name").fill("Test Person");
  await page.getByLabel("Email").fill(`smoke-${Date.now()}@example.com`);
  await page.getByRole("button", { name: "Join waitlist", exact: true }).click();
  await expect(page.getByText("You're on the list")).toBeVisible();

  expect((await request.get("/nope")).status()).toBe(404);
  expect((await request.get("/admin")).status()).toBe(401);
  expect(errors).toEqual([]);
});
