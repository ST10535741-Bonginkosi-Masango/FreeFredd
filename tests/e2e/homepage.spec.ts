import { expect, test } from "@playwright/test";

test("homepage introduces the FreeFredd workbench", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/FreeFredd/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /You don't need to code to build what comes next/i,
    }),
  ).toBeVisible();
  await expect(page.getByText(/Illustrative starter briefs/i)).toBeVisible();
});

test("observation intake confirms valid submissions as a local demo only", async ({ page }) => {
  await page.goto("/");

  await page
    .getByLabel("What is happening?")
    .fill("People in my area wait hours at the clinic to collect repeat medication.");
  await page.getByLabel("Where does it happen?").fill("Soweto");

  await page.getByRole("button", { name: /Add to the demo workbench/i }).click();

  await expect(page.getByText("Observation captured in this demo.")).toBeVisible();
  await expect(page.getByText(/Your entry has not been sent anywhere/i)).toBeVisible();
});

test("help controls toggle a local demo state", async ({ page }) => {
  await page.goto("/");

  const helpButton = page.locator('[data-pickup="SPEC-014"]');
  const feedback = page.locator("#feedback-SPEC-014");

  await helpButton.click();

  await expect(helpButton).toHaveAttribute("aria-pressed", "true");
  await expect(feedback).toContainText("Saved in this browser demo only");

  await helpButton.click();

  await expect(helpButton).toHaveAttribute("aria-pressed", "false");
  await expect(feedback).toBeHidden();
});
