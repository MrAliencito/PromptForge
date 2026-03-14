import { expect, test } from "@playwright/test";

async function login(page: import("@playwright/test").Page) {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Email").fill("demo@promptforge.dev");
  await page.getByLabel("Contraseña").fill("PromptForge123!");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
}

test("login works", async ({ page }) => {
  await login(page);
  await expect(page.getByText("Bienvenido de nuevo")).toBeVisible();
});

test("create prompt, save version and share prompt", async ({ page }) => {
  await login(page);
  await page.goto("/prompts");
  await page.waitForLoadState("networkidle");

  const unique = `Playwright prompt ${Date.now()}`;
  await page.getByLabel("Título").fill(unique);
  await page.getByLabel("Resumen").fill("Generado por Playwright para validar la creación de prompts.");
  await page.getByLabel("Prompt de sistema").fill("Eres una asistente de QA concisa.");
  await page.getByLabel("Prompt de usuario").fill("Redacta una release note para la última feature.");
  await page.getByRole("button", { name: "Guardar prompt" }).click();

  await expect(page.locator("h1", { hasText: unique })).toBeVisible();
  await page.getByLabel("Nota del cambio").fill("Revisión Playwright");
  await page.getByLabel("Resumen").fill("Resumen actualizado desde Playwright.");
  await page.getByRole("button", { name: "Guardar nueva versión" }).click();
  await expect(page.getByText("Revisión Playwright")).toBeVisible();

  await page.getByPlaceholder("Título del snapshot").fill(`${unique} snapshot público`);
  await page.getByRole("button", { name: "Crear enlace para compartir" }).click();
  await expect(page.getByText("/share/")).toBeVisible();
});

test("run comparison in playground", async ({ page }) => {
  await login(page);
  await page.goto("/playground");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Correr comparación side-by-side" }).click();
  await expect(page.getByText("Carril A")).toBeVisible();
  await expect(page.getByText("Carril B")).toBeVisible();
  await expect(page.getByText("Mock synthesis for mock-synth")).toBeVisible();
  await expect(page.getByText("Mock synthesis for mock-critic")).toBeVisible();
});
