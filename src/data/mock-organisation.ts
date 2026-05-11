// src/data/mock-organisation.ts
import type { Organisation } from "./types";

export const mockOrganisation: Organisation = {
  id: "org1",
  nom: "Ministère des Affaires Sociales",
  domaines: ["sante.gouv.fr", "social.gouv.fr", "travail.gouv.fr"],
  dateCreation: "2023-01-15",
  provisionnement: "invitation",
  partageExterne: { niveauRestriction: 1 },
  securite: { twoFactorEnabled: true, encryptionEnabled: false },
  messagerieCalendrier: { active: true },
};
