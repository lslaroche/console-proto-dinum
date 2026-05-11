import { test, expect } from "@playwright/test";

test.describe("Usagers", () => {
  test("affiche la liste des usagers", async ({ page }) => {
    await page.goto("/usagers");
    await expect(page.getByRole("heading", { name: "Usagers" })).toBeVisible();
    await expect(page.getByText("Sarah Najar")).toBeVisible();
    await expect(page.getByText("Marc Dupont")).toBeVisible();
  });

  test("peut filtrer par statut Invité", async ({ page }) => {
    await page.goto("/usagers");
    await page.getByRole("combobox", { name: "Statut" }).selectOption("INVITE");
    await expect(page.getByText("Thomas Bernard")).toBeVisible();
    await expect(page.getByText("Sarah Najar")).not.toBeVisible();
  });

  test("peut rechercher par nom", async ({ page }) => {
    await page.goto("/usagers");
    await page.getByPlaceholder("Nom, prénom ou email").fill("claire");
    await expect(page.getByText("Claire Martin")).toBeVisible();
    await expect(page.getByText("Marc Dupont")).not.toBeVisible();
  });

  test("ouvre le détail d'un usager au clic", async ({ page }) => {
    await page.goto("/usagers");
    await page.getByRole("button", { name: "Sarah Najar" }).click();
    await expect(
      page.getByRole("complementary", { name: /Détail de Sarah Najar/ }),
    ).toBeVisible();
    await expect(page.getByText("sarah.najar@sante.gouv.fr")).toBeVisible();
  });

  test("peut fermer le panneau détail", async ({ page }) => {
    await page.goto("/usagers");
    await page.getByRole("button", { name: "Sarah Najar" }).click();
    await page.getByRole("button", { name: "Fermer" }).click();
    await expect(page.getByRole("complementary")).not.toBeVisible();
  });
});
