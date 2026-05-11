// src/data/mock-activite.ts
import type { Newcomer, DemandeAdhesion, AutomationLog, DomaineMail } from "./types";

export const mockNewcomers: Newcomer[] = [
  { id: "n1", prenom: "Thomas", nom: "Bernard", email: "thomas.bernard@sante.gouv.fr", dateArrivee: "2026-04-20", groupeIds: ["g1"] },
  { id: "n2", prenom: "Julie", nom: "Simon", email: "julie.simon@sante.gouv.fr", dateArrivee: "2026-05-01", groupeIds: ["g2"] },
];

export const mockDemandesAdhesion: DemandeAdhesion[] = [
  { id: "da1", prenom: "Emma", nom: "Leclerc", email: "emma.leclerc@social.gouv.fr", groupeId: "g4", groupeNom: "Projets Stratégiques", dateDemande: "2026-05-08", message: "Souhaite rejoindre pour le projet interministériel." },
  { id: "da2", prenom: "Nicolas", nom: "Lefebvre", email: "nicolas.lefebvre@consultant.com", groupeId: "g2", groupeNom: "Direction Numérique", dateDemande: "2026-05-09" },
];

export const mockAutomationLogs: AutomationLog[] = [
  { id: "al1", description: "Thomas Bernard ajouté automatiquement au groupe Agents", date: "2026-04-20T10:00:00Z", groupeId: "g8" },
  { id: "al2", description: "Julie Simon ajoutée automatiquement au groupe Agents", date: "2026-05-01T09:00:00Z", groupeId: "g8" },
];

export const mockDomainesMail: DomaineMail[] = [
  { id: "dm1", domaine: "sante.gouv.fr", emailCount: 142, statut: "active" },
  { id: "dm2", domaine: "social.gouv.fr", emailCount: 87, statut: "active" },
  { id: "dm3", domaine: "travail.gouv.fr", emailCount: 34, statut: "en_attente" },
];
