import { test, expect } from "@playwright/test";

test.describe("Devil Fruit modal", () => {
  test("opens on click and closes with Escape", async ({ page }) => {
    await page.goto("/#treasures");
    await page.locator("#treasures").scrollIntoViewIfNeeded();

    const firstFruitCard = page.locator("#treasures button").first();
    await firstFruitCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  });
});
