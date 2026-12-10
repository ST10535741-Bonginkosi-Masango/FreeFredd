import { expect, test } from "@playwright/test";

test("homepage introduces FreeFredd", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/FreeFredd/);
  await expect(page.getByRole("heading", { name: /Real-world problems/i })).toBeVisible();
});
