// src/data/types.ts

export type Role = "SUPER_ADMIN" | "AGENT";
export type UsagerStatut = "ACTIVE" | "INVITE" | "DESACTIVE";
export type UserType = "INTERNE" | "EXTERNE";
export type GroupeRole = "administration" | "coordination" | "membre";
export type AppId = "docs" | "fichiers" | "tchap" | "grist" | "visio" | "calendrier";
export type RoleRessource = "Administrateur" | "Éditeur" | "Lecteur" | "Membre" | "Organisateur" | "Participant";
export type NiveauPartageExterne = 0 | 1 | 2;
export type ModeProvisionnement = "automatique" | "invitation" | "validation";

export interface Organisation {
  id: string;
  nom: string;
  domaines: string[];
  dateCreation: string;
  provisionnement: ModeProvisionnement;
  partageExterne: { niveauRestriction: NiveauPartageExterne };
  securite: { twoFactorEnabled: boolean; encryptionEnabled: boolean };
  messagerieCalendrier: { active: boolean };
}

export interface Usager {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  role: Role;
  statut: UsagerStatut;
  userType: UserType;
  derniereConnexion: string | null;
  dateCreation: string;
  groupeIds: string[];
}

export interface Groupe {
  id: string;
  nom: string;
  email: string;
  description?: string;
  membresCount: number;
  administrationIds: string[];
  coordinationIds: string[];
  isBaseGroup?: boolean;
}

export interface GroupeMembre {
  usagerId: string;
  groupeId: string;
  role: GroupeRole;
}

export interface Ressource {
  id: string;
  groupeId: string;
  app: AppId;
  nom: string;
  role: RoleRessource;
  recurrence?: string;
}

export interface Newcomer {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  dateArrivee: string;
  groupeIds: string[];
}

export interface DemandeAdhesion {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  groupeId: string;
  groupeNom: string;
  dateDemande: string;
  message?: string;
}

export interface AutomationLog {
  id: string;
  description: string;
  date: string;
  groupeId: string;
}

export interface DomaineMail {
  id: string;
  domaine: string;
  emailCount: number;
  statut: "active" | "action_requise" | "en_attente";
}
