// src/data/mock-usagers.ts
import type { Usager } from "./types";

export const mockUsagers: Usager[] = [
  { id: "u1", prenom: "Sarah", nom: "Najar", email: "sarah.najar@sante.gouv.fr", role: "SUPER_ADMIN", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-10T09:30:00Z", dateCreation: "2023-02-01", groupeIds: ["g1", "g2", "g8"] },
  { id: "u2", prenom: "Marc", nom: "Dupont", email: "marc.dupont@sante.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-09T14:00:00Z", dateCreation: "2023-03-10", groupeIds: ["g1", "g3"] },
  { id: "u3", prenom: "Claire", nom: "Martin", email: "claire.martin@social.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-08T11:00:00Z", dateCreation: "2023-04-05", groupeIds: ["g2", "g4"] },
  { id: "u4", prenom: "Thomas", nom: "Bernard", email: "thomas.bernard@sante.gouv.fr", role: "AGENT", statut: "INVITE", userType: "INTERNE", derniereConnexion: null, dateCreation: "2026-04-20", groupeIds: ["g1"] },
  { id: "u5", prenom: "Emma", nom: "Leclerc", email: "emma.leclerc@social.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-07T16:30:00Z", dateCreation: "2023-06-15", groupeIds: ["g3", "g5"] },
  { id: "u6", prenom: "Lucas", nom: "Moreau", email: "lucas.moreau@travail.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-06T10:00:00Z", dateCreation: "2023-07-20", groupeIds: ["g4", "g6"] },
  { id: "u7", prenom: "Sophie", nom: "Petit", email: "sophie.petit@sante.gouv.fr", role: "AGENT", statut: "DESACTIVE", userType: "INTERNE", derniereConnexion: "2025-12-01T09:00:00Z", dateCreation: "2022-11-10", groupeIds: [] },
  { id: "u8", prenom: "Pierre", nom: "Robert", email: "pierre.robert@agence-externe.fr", role: "AGENT", statut: "ACTIVE", userType: "EXTERNE", derniereConnexion: "2026-05-05T13:00:00Z", dateCreation: "2024-01-10", groupeIds: ["g5"] },
  { id: "u9", prenom: "Julie", nom: "Simon", email: "julie.simon@sante.gouv.fr", role: "AGENT", statut: "INVITE", userType: "INTERNE", derniereConnexion: null, dateCreation: "2026-05-01", groupeIds: ["g2"] },
  { id: "u10", prenom: "Antoine", nom: "Laurent", email: "antoine.laurent@social.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-04T09:00:00Z", dateCreation: "2023-09-01", groupeIds: ["g1", "g6", "g7"] },
  { id: "u11", prenom: "Marie", nom: "Thomas", email: "marie.thomas@travail.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-03T15:00:00Z", dateCreation: "2023-10-15", groupeIds: ["g3", "g7"] },
  { id: "u12", prenom: "Nicolas", nom: "Lefebvre", email: "nicolas.lefebvre@consultant.com", role: "AGENT", statut: "ACTIVE", userType: "EXTERNE", derniereConnexion: "2026-04-30T11:00:00Z", dateCreation: "2024-03-01", groupeIds: ["g4"] },
  { id: "u13", prenom: "Laura", nom: "Garcia", email: "laura.garcia@sante.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-02T10:00:00Z", dateCreation: "2024-02-10", groupeIds: ["g1", "g5"] },
  { id: "u14", prenom: "Kevin", nom: "Martinez", email: "kevin.martinez@social.gouv.fr", role: "AGENT", statut: "DESACTIVE", userType: "INTERNE", derniereConnexion: "2025-10-15T09:00:00Z", dateCreation: "2022-08-01", groupeIds: [] },
  { id: "u15", prenom: "Camille", nom: "Roux", email: "camille.roux@travail.gouv.fr", role: "AGENT", statut: "ACTIVE", userType: "INTERNE", derniereConnexion: "2026-05-01T14:00:00Z", dateCreation: "2024-04-01", groupeIds: ["g6", "g7"] },
];
