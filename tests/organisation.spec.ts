import { test, expect } from "@playwright/test";

test.describe("Organisation", () => {
  test("affiche les informations de l'organisation", async ({ page }) => {
    await page.goto("/organisation");
    await expect(page.getByRole("heading", { name: "Organisation" })).toBeVisible();
    await expect(page.getByText("Ministère des Affaires Sociales")).toBeVisible();
    await expect(page.getByText("sante.gouv.fr")).toBeVisible();
  });

  test("les boutons Enregistrer et Annuler sont désactivés par défaut", async ({ page }) => {
    await page.goto("/organisation");
    await expect(
      page.getByRole("button", { name: "Enregistrer les modifications" }),
    ).toBeDisabled();
    await expect(page.getByRole("button", { name: "Annuler" })).toBeDisabled();
  });

  test("peut modifier le provisionnement et enregistrer", async ({ page }) => {
    await page.goto("/organisation");
    await page.getByRole("radio", { name: /Sur validation/ }).click();
    await expect(
      page.getByRole("button", { name: "Enregistrer les modifications" }),
    ).toBeEnabled();
    await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
    await expect(page.getByText("Paramètres enregistrés")).toBeVisible();
  });

  test("peut annuler les modifications", async ({ page }) => {
    await page.goto("/organisation");
    await page.getByRole("radio", { name: /Automatique/ }).click();
    await page.getByRole("button", { name: "Annuler" }).click();
    await expect(
      page.getByRole("button", { name: "Enregistrer les modifications" }),
    ).toBeDisabled();
  });
});
