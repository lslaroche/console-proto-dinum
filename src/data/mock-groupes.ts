// src/data/mock-groupes.ts
import type { Groupe, GroupeMembre } from "./types";

export const mockGroupes: Groupe[] = [
  { id: "g1", nom: "Équipe Communication", email: "communication@sante.gouv.fr", description: "Équipe en charge de la communication institutionnelle", membresCount: 5, administrationIds: ["u1"], coordinationIds: ["u2"], isBaseGroup: false },
  { id: "g2", nom: "Direction Numérique", email: "numerique@sante.gouv.fr", description: "Direction des systèmes d'information", membresCount: 4, administrationIds: ["u1"], coordinationIds: ["u3"], isBaseGroup: false },
  { id: "g3", nom: "RH et Recrutement", email: "rh@social.gouv.fr", description: "Ressources humaines et recrutement", membresCount: 3, administrationIds: ["u1"], coordinationIds: [], isBaseGroup: false },
  { id: "g4", nom: "Projets Stratégiques", email: "projets@travail.gouv.fr", description: "Suivi des projets stratégiques interministériels", membresCount: 3, administrationIds: ["u1"], coordinationIds: ["u6"], isBaseGroup: false },
  { id: "g5", nom: "Partenariats Externes", email: "partenariats@sante.gouv.fr", description: "Relations avec les partenaires extérieurs", membresCount: 3, administrationIds: ["u1"], coordinationIds: [], isBaseGroup: false },
  { id: "g6", nom: "Formation et Compétences", email: "formation@travail.gouv.fr", description: "Plan de formation et développement des compétences", membresCount: 3, administrationIds: ["u1"], coordinationIds: ["u6"], isBaseGroup: false },
  { id: "g7", nom: "Innovation et R&D", email: "innovation@social.gouv.fr", description: "Veille et expérimentation de nouvelles solutions", membresCount: 3, administrationIds: ["u1"], coordinationIds: [], isBaseGroup: false },
  { id: "g8", nom: "Agents", email: "agents@sante.gouv.fr", description: "Groupe de base — tous les agents de l'organisation", membresCount: 15, administrationIds: ["u1"], coordinationIds: [], isBaseGroup: true },
];

export const mockGroupeMembres: GroupeMembre[] = [
  { usagerId: "u1", groupeId: "g1", role: "administration" },
  { usagerId: "u2", groupeId: "g1", role: "coordination" },
  { usagerId: "u4", groupeId: "g1", role: "membre" },
  { usagerId: "u10", groupeId: "g1", role: "membre" },
  { usagerId: "u13", groupeId: "g1", role: "membre" },
  { usagerId: "u1", groupeId: "g2", role: "administration" },
  { usagerId: "u3", groupeId: "g2", role: "coordination" },
  { usagerId: "u9", groupeId: "g2", role: "membre" },
  { usagerId: "u2", groupeId: "g3", role: "membre" },
  { usagerId: "u5", groupeId: "g3", role: "membre" },
  { usagerId: "u11", groupeId: "g3", role: "membre" },
  { usagerId: "u3", groupeId: "g4", role: "membre" },
  { usagerId: "u6", groupeId: "g4", role: "coordination" },
  { usagerId: "u12", groupeId: "g4", role: "membre" },
  { usagerId: "u5", groupeId: "g5", role: "membre" },
  { usagerId: "u8", groupeId: "g5", role: "membre" },
  { usagerId: "u13", groupeId: "g5", role: "membre" },
  { usagerId: "u6", groupeId: "g6", role: "coordination" },
  { usagerId: "u10", groupeId: "g6", role: "membre" },
  { usagerId: "u15", groupeId: "g6", role: "membre" },
  { usagerId: "u10", groupeId: "g7", role: "membre" },
  { usagerId: "u11", groupeId: "g7", role: "membre" },
  { usagerId: "u15", groupeId: "g7", role: "membre" },
];
