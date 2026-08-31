import { test, expect } from "@playwright/test";

test.describe("Theme toggle", () => {
  test("switches the page theme back and forth", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");

    const initialTheme = await html.getAttribute("data-theme");
    expect(["dark", "light"]).toContain(initialTheme);

    const toggle = page.locator('button[aria-label*="Switch to"]');
    await toggle.click();
    await expect(html).not.toHaveAttribute("data-theme", initialTheme ?? "");

    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", initialTheme ?? "");
  });
});

test.describe("Language toggle", () => {
  test("switches site content between English and Spanish", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: "Contact", exact: true })
    ).toBeVisible();

    await page.getByRole("button", { name: /cambiar a español/i }).click();

    await expect(
      page.getByRole("link", { name: "Contacto", exact: true })
    ).toBeVisible();
  });
});
