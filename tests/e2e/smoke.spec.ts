import { expect, test } from "@playwright/test";

test("smoke: home, language toggle, tabs, plans, 404, admin", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("birth details");

  await page.getByRole("button", { name: "हिन्दी" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("जन्म विवरण");
  await page.getByRole("button", { name: "EN", exact: true }).click();

  await page.getByRole("tab", { name: "Dasha" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("See the dasha periods");

  await expect(page.getByRole("link", { name: "Purchase plan" })).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Try the demo" }).first()).toHaveAttribute("href", "https://prescriptionpad.levelupautomations.in");

  expect((await request.get("/nope")).status()).toBe(404);
  expect((await request.get("/admin")).status()).toBe(401);
  expect(errors).toEqual([]);
});
