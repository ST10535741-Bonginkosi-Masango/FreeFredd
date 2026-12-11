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
  await expect(page.getByRole("link", { name: "Privacy notice" })).toHaveAttribute(
    "href",
    "/privacy",
  );
});

test("privacy notice explains current demo data handling", async ({ page }) => {
  await page.goto("/privacy");

  await expect(page).toHaveTitle(/Privacy notice — FreeFredd/);
  await expect(page.getByRole("heading", { name: "Privacy notice", level: 1 })).toBeVisible();
  await expect(page.getByText(/does not send or save your entries/i)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Website delivery" })).toBeVisible();
});

test("homepage does not request Google Fonts assets", async ({ page }) => {
  const fontRequests: string[] = [];

  page.on("request", (request) => {
    const hostname = new URL(request.url()).hostname;
    if (hostname === "fonts.googleapis.com" || hostname === "fonts.gstatic.com") {
      fontRequests.push(request.url());
    }
  });

  await page.goto("/");

  expect(fontRequests).toEqual([]);
});

test("observation confirmation starts hidden", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("#form-success")).toBeHidden();
});

test("invalid observation submissions do not show confirmation or change the URL", async ({
  page,
}) => {
  await page.goto("/");
  const initialUrl = page.url();

  await page.getByLabel("Where does it happen?").fill("Soweto");
  await page.getByRole("button", { name: /Add to the demo workbench/i }).click();

  await expect(page.locator("#form-success")).toBeHidden();
  await expect(page).toHaveURL(initialUrl);
});

test("valid observation submissions stay local and show confirmation", async ({ page }) => {
  await page.goto("/");
  const initialUrl = page.url();
  const submittedNavigationUrls: string[] = [];

  page.on("request", (request) => {
    if (request.isNavigationRequest() && request.url() !== initialUrl) {
      submittedNavigationUrls.push(request.url());
    }
  });

  await page
    .getByLabel("What is happening?")
    .fill("People in my area wait hours at the clinic to collect repeat medication.");
  await page.getByLabel("Where does it happen?").fill("Soweto");
  await page.getByRole("button", { name: /Add to the demo workbench/i }).click();

  await expect(page.getByText("Observation captured in this demo.")).toBeVisible();
  await expect(page.getByText(/Your entry has not been sent anywhere/i)).toBeVisible();
  await expect(page).toHaveURL(initialUrl);
  expect(submittedNavigationUrls).toEqual([]);
});

test("observation submissions do not send field values when JavaScript is disabled", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  try {
    await page.goto("/");
    await expect(page.locator("#form-success")).toBeHidden();
    const initialUrl = page.url();
    const submittedNavigationUrls: string[] = [];

    page.on("request", (request) => {
      if (request.isNavigationRequest() && request.url() !== initialUrl) {
        submittedNavigationUrls.push(request.url());
      }
    });

    await page
      .getByLabel("What is happening?")
      .fill("People in my area wait hours at the clinic to collect repeat medication.");
    await page.getByLabel("Where does it happen?").fill("Soweto");
    await page.getByRole("button", { name: /Add to the demo workbench/i }).click();

    expect(page.url()).toBe(initialUrl);
    expect(submittedNavigationUrls).toEqual([]);
  } finally {
    await context.close();
  }
});

test("help controls toggle a local demo state", async ({ page }) => {
  await page.goto("/");

  const helpButton = page.locator('[data-pickup="SPEC-014"]');
  const feedback = page.locator("#feedback-SPEC-014");

  await expect(feedback).toBeHidden();
  await helpButton.click();

  await expect(helpButton).toHaveAttribute("aria-pressed", "true");
  await expect(feedback).toContainText("Saved in this browser demo only");

  await helpButton.click();

  await expect(helpButton).toHaveAttribute("aria-pressed", "false");
  await expect(feedback).toBeHidden();
});
