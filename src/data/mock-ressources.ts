// src/data/mock-ressources.ts
import type { Ressource } from "./types";

export const mockRessources: Ressource[] = [
  { id: "r1", groupeId: "g1", app: "docs", nom: "Communication / Communiqués 2026", role: "Éditeur" },
  { id: "r2", groupeId: "g1", app: "fichiers", nom: "Communication / Archives", role: "Lecteur" },
  { id: "r3", groupeId: "g1", app: "tchap", nom: "Équipe Communication", role: "Membre" },
  { id: "r4", groupeId: "g1", app: "calendrier", nom: "Réunions hebdo Comm", role: "Participant", recurrence: "Tous les lundis 10h" },
  { id: "r5", groupeId: "g2", app: "docs", nom: "Direction Numérique / Feuille de route", role: "Administrateur" },
  { id: "r6", groupeId: "g2", app: "grist", nom: "Suivi projets SI", role: "Éditeur" },
  { id: "r7", groupeId: "g2", app: "tchap", nom: "Direction Numérique", role: "Membre" },
  { id: "r8", groupeId: "g3", app: "docs", nom: "RH / Onboarding 2026", role: "Éditeur" },
  { id: "r9", groupeId: "g3", app: "fichiers", nom: "RH / Contrats", role: "Administrateur" },
  { id: "r10", groupeId: "g4", app: "grist", nom: "Projets Stratégiques / Tableau de bord", role: "Éditeur" },
  { id: "r11", groupeId: "g4", app: "visio", nom: "Comité de pilotage", role: "Organisateur" },
  { id: "r12", groupeId: "g5", app: "docs", nom: "Partenariats / Conventions", role: "Éditeur" },
  { id: "r13", groupeId: "g5", app: "tchap", nom: "Partenaires externes", role: "Membre" },
  { id: "r14", groupeId: "g6", app: "docs", nom: "Formation / Catalogue 2026", role: "Éditeur" },
  { id: "r15", groupeId: "g7", app: "grist", nom: "Innovation / Radar technologique", role: "Éditeur" },
];
