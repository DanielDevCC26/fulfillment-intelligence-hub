import { expect, test } from "@playwright/test";

test.describe("Ambiente de testes E2E", () => {
  test("deve carregar e interagir com uma página", async ({ page }) => {
    await page.setContent(`
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <title>Fulfillment Intelligence Hub</title>
        </head>
        <body>
          <h1>Fulfillment Intelligence Hub</h1>
          <button onclick="this.textContent = 'Validado'">
            Validar ambiente
          </button>
        </body>
      </html>
    `);

    await expect(page).toHaveTitle("Fulfillment Intelligence Hub");

    await expect(
      page.getByRole("heading", {
        name: "Fulfillment Intelligence Hub",
      }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Validar ambiente" }).click();

    await expect(page.getByRole("button", { name: "Validado" })).toBeVisible();
  });
});
