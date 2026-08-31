import { test, expect } from "@playwright/test";

test.describe("Contact form (UI)", () => {
  test("shows a success message after a successful submission", async ({ page }) => {
    // Mocked at the network boundary — this test never touches the real
    // API route or Resend, so it needs no secrets and never sends mail.
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto("/#contact");
    await page.getByRole("button", { name: /tap to answer/i }).click();

    await page.getByLabel("Name", { exact: true }).fill("Ada Lovelace");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page
      .getByLabel("Message", { exact: true })
      .fill("Loved the portfolio, let's talk!");

    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByText(/message sent/i)).toBeVisible();
  });
});

// These hit the real running server directly (not mocked), but only ever
// exercise validation paths that return before the route touches Resend —
// so they need no RESEND_API_KEY and never send a real email. Each uses a
// distinct fake IP so they don't share the route's per-IP rate limit.
test.describe("Contact API validation", () => {
  test("rejects an invalid email", async ({ request }) => {
    const res = await request.post("/api/contact", {
      headers: { "x-forwarded-for": "203.0.113.10" },
      data: {
        name: "Test",
        email: "not-an-email",
        message: "A long enough message.",
      },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).error).toBe("invalid_email");
  });

  test("rejects a too-short message", async ({ request }) => {
    const res = await request.post("/api/contact", {
      headers: { "x-forwarded-for": "203.0.113.11" },
      data: { name: "Test", email: "test@example.com", message: "hi" },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).error).toBe("invalid_message");
  });

  test("quietly no-ops when the honeypot field is filled", async ({ request }) => {
    const res = await request.post("/api/contact", {
      headers: { "x-forwarded-for": "203.0.113.12" },
      data: {
        name: "Bot",
        email: "bot@example.com",
        message: "spam spam spam spam",
        company: "Acme",
      },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });
});
