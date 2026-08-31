import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads with the right title and hero content", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Bryan Bonilla/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Bryan Gersain"
    );
  });

  test("nav links jump to the right section", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Treasures", exact: true }).click();
    await expect(page.locator("#treasures")).toBeInViewport();
  });
});
