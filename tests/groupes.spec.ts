import { test, expect } from "@playwright/test";

test.describe("Groupes", () => {
  test("affiche la liste des groupes", async ({ page }) => {
    await page.goto("/groupes");
    await expect(page.getByRole("heading", { name: "Groupes" })).toBeVisible();
    await expect(page.getByText("Équipe Communication")).toBeVisible();
    await expect(page.getByText("Direction Numérique")).toBeVisible();
  });

  test("affiche le groupe de base Agents avec badge", async ({ page }) => {
    await page.goto("/groupes");
    await expect(page.getByRole("button", { name: "Agents" })).toBeVisible();
    await expect(page.getByText("Groupe de base")).toBeVisible();
  });

  test("ouvre le panneau détail au clic sur un groupe", async ({ page }) => {
    await page.goto("/groupes");
    await page.getByRole("button", { name: "Équipe Communication" }).click();
    await expect(
      page.getByRole("complementary", { name: /Détail du groupe Équipe Communication/ }),
    ).toBeVisible();
  });

  test("peut fermer le panneau détail", async ({ page }) => {
    await page.goto("/groupes");
    await page.getByRole("button", { name: "Équipe Communication" }).click();
    await page.getByRole("button", { name: "Fermer" }).click();
    await expect(page.getByRole("complementary")).not.toBeVisible();
  });

  test("ouvre la modale créer un groupe", async ({ page }) => {
    await page.goto("/groupes");
    await page.getByRole("button", { name: "Créer un groupe" }).click();
    await expect(page.getByRole("dialog", { name: "Créer un groupe" })).toBeVisible();
  });

  test("génère un email automatique dans la modale", async ({ page }) => {
    await page.goto("/groupes");
    await page.getByRole("button", { name: "Créer un groupe" }).click();
    await page.getByLabel("Nom du groupe").fill("Équipe Finance");
    await expect(page.getByText(/equipe-finance@sante\.gouv\.fr/)).toBeVisible();
  });
});
