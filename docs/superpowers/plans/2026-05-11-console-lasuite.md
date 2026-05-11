# Console LaSuite — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild LaSuite Console v1.1 (React/Vite/shadcn/Tailwind) dans le template Next.js 15 / DSFR, en conservant toutes les features avec des données mock.

**Architecture:** Next.js 15 App Router, route group `(console)` pour le layout admin (header + sidebar), données mock en TypeScript pur (pas de DB pour le proto). Toutes les pages interactives sont des Client Components. Contexte React pour le rôle utilisateur (SUPER_ADMIN / AGENT).

**Tech Stack:** Next.js 15 (App Router), TypeScript strict, @codegouvfr/react-dsfr, React Context API, Playwright E2E

---

## Carte des fichiers

### À créer

**Types et données mock**
- `src/data/types.ts` — interfaces TypeScript pour tout le domaine
- `src/data/mock-organisation.ts` — 1 organisation avec config complète
- `src/data/mock-usagers.ts` — ~20 utilisateurs (mix ACTIVE/INVITE/DESACTIVE, INTERNE/EXTERNE)
- `src/data/mock-groupes.ts` — 8 groupes
- `src/data/mock-ressources.ts` — ressources par groupe (Docs, Fichiers, Tchap, Grist, Visio, Calendrier)
- `src/data/mock-activite.ts` — nouveaux arrivants, demandes d'accès, logs automation

**Contextes**
- `src/contexts/role-context.tsx` — rôle courant (SUPER_ADMIN/AGENT) + utilisateur connecté

**Layout console**
- `src/app/(console)/layout.tsx` — layout avec header + sidebar
- `src/components/layout/lasuite-header.tsx` — header LaSuite avec toggle de rôle
- `src/components/layout/console-sidebar.tsx` — sidebar de navigation gauche

**Pages App Router**
- `src/app/(console)/organisation/page.tsx`
- `src/app/(console)/groupes/page.tsx`
- `src/app/(console)/usagers/page.tsx`
- `src/app/(console)/messagerie/page.tsx`
- `src/app/mon-compte/page.tsx`

**Composants pages (tous "use client")**
- `src/components/organisation/organisation-page.tsx`
- `src/components/groupes/groupes-page.tsx`
- `src/components/groupes/groupe-detail-panel.tsx`
- `src/components/usagers/usagers-page.tsx`
- `src/components/usagers/usager-detail-sheet.tsx`
- `src/components/messagerie/messagerie-page.tsx`
- `src/components/mon-compte/mon-compte-page.tsx`

**Composants partagés**
- `src/components/shared/status-badge.tsx` — badge statut ACTIVE/INVITE/DESACTIVE
- `src/components/shared/app-badge.tsx` — badge icône app (Tchap, Docs…)

**Tests**
- `tests/navigation.spec.ts` — navigation entre pages
- `tests/organisation.spec.ts` — affichage et modification des paramètres
- `tests/usagers.spec.ts` — liste, filtre, détail utilisateur
- `tests/groupes.spec.ts` — liste groupes, ouverture panneau détail

### À modifier
- `src/app/layout.tsx` — titre + metadata "Console LaSuite", wrap avec RoleProvider
- `src/app/page.tsx` — redirect vers `/organisation`

---

## Task 1 : Types et données mock

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/mock-organisation.ts`
- Create: `src/data/mock-usagers.ts`
- Create: `src/data/mock-groupes.ts`
- Create: `src/data/mock-ressources.ts`
- Create: `src/data/mock-activite.ts`

- [ ] **Step 1.1 : Créer les types TypeScript**

```typescript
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
```

- [ ] **Step 1.2 : Créer les données mock organisation**

```typescript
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
```

- [ ] **Step 1.3 : Créer les données mock usagers**

```typescript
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
```

- [ ] **Step 1.4 : Créer les données mock groupes**

```typescript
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
```

- [ ] **Step 1.5 : Créer les données mock ressources**

```typescript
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
```

- [ ] **Step 1.6 : Créer les données mock activité**

```typescript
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
```

- [ ] **Step 1.7 : Commit**

```bash
git add src/data/
git commit -m "feat: add domain types and mock data for LaSuite console"
```

---

## Task 2 : Contexte rôle et layout console

**Files:**
- Create: `src/contexts/role-context.tsx`
- Create: `src/components/layout/lasuite-header.tsx`
- Create: `src/components/layout/console-sidebar.tsx`
- Create: `src/app/(console)/layout.tsx`

- [ ] **Step 2.1 : Créer le contexte de rôle**

```tsx
// src/contexts/role-context.tsx
"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Role, Usager } from "@/data/types";
import { mockUsagers } from "@/data/mock-usagers";

interface RoleContextValue {
  currentUser: Usager;
  role: Role;
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }): React.ReactElement {
  const [role, setRole] = useState<Role>("SUPER_ADMIN");
  const currentUser = mockUsagers[0]; // Sarah Najar — SUPER_ADMIN

  return (
    <RoleContext.Provider value={{ currentUser, role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}
```

- [ ] **Step 2.2 : Créer le header LaSuite**

```tsx
// src/components/layout/lasuite-header.tsx
"use client";
import Link from "next/link";
import { fr } from "@codegouvfr/react-dsfr";
import { useRole } from "@/contexts/role-context";

export function LasuiteHeader(): React.ReactElement {
  const { currentUser, role, setRole } = useRole();

  return (
    <header role="banner" className="fr-header">
      <div className="fr-header__body">
        <div className="fr-container-fluid">
          <div className="fr-header__body-row">
            <div className="fr-header__brand fr-enlarge-link">
              <div className="fr-header__brand-top">
                <div className="fr-header__logo">
                  <p className="fr-logo">
                    République<br />Française
                  </p>
                </div>
              </div>
              <div className="fr-header__service">
                <Link href="/organisation" title="Accueil Console LaSuite">
                  <p className="fr-header__service-title">Console LaSuite</p>
                </Link>
                <p className="fr-header__service-tagline">
                  {currentUser.prenom} {currentUser.nom} — {role === "SUPER_ADMIN" ? "Super Admin" : "Agent"}
                </p>
              </div>
            </div>
            <div className="fr-header__tools">
              <div className="fr-header__tools-links">
                <ul className="fr-btns-group">
                  <li>
                    <button
                      className={fr.cx("fr-btn", "fr-btn--sm", "fr-btn--tertiary")}
                      onClick={() => setRole(role === "SUPER_ADMIN" ? "AGENT" : "SUPER_ADMIN")}
                    >
                      Vue : {role === "SUPER_ADMIN" ? "Super Admin" : "Agent"}
                    </button>
                  </li>
                  <li>
                    <Link
                      className={fr.cx("fr-btn", "fr-btn--sm", "fr-btn--tertiary", "fr-icon-account-circle-line", "fr-btn--icon-left")}
                      href="/mon-compte"
                    >
                      Mon compte
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2.3 : Créer la sidebar de navigation**

```tsx
// src/components/layout/console-sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fr } from "@codegouvfr/react-dsfr";
import { useRole } from "@/contexts/role-context";

interface NavItem {
  href: string;
  label: string;
  iconClass: string;
  superAdminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/organisation", label: "Organisation", iconClass: "fr-icon-government-line", superAdminOnly: true },
  { href: "/groupes", label: "Groupes", iconClass: "fr-icon-group-line" },
  { href: "/usagers", label: "Usagers", iconClass: "fr-icon-user-line" },
  { href: "/messagerie", label: "Messagerie", iconClass: "fr-icon-mail-line", superAdminOnly: true },
];

export function ConsoleSidebar(): React.ReactElement {
  const pathname = usePathname();
  const { role } = useRole();

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.superAdminOnly || role === "SUPER_ADMIN",
  );

  return (
    <nav className="fr-sidemenu" aria-label="Navigation principale" style={{ minWidth: 240 }}>
      <div className="fr-sidemenu__inner">
        <ul className="fr-sidemenu__list">
          {visibleItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.href} className={`fr-sidemenu__item${isActive ? " fr-sidemenu__item--active" : ""}`}>
                <Link
                  className={fr.cx("fr-sidemenu__link", item.iconClass as Parameters<typeof fr.cx>[0])}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2.4 : Créer le layout du groupe de routes (console)**

```tsx
// src/app/(console)/layout.tsx
import { LasuiteHeader } from "@/components/layout/lasuite-header";
import { ConsoleSidebar } from "@/components/layout/console-sidebar";
import { fr } from "@codegouvfr/react-dsfr";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <LasuiteHeader />
      <div className={fr.cx("fr-container-fluid")} style={{ display: "flex", minHeight: "calc(100vh - 80px)" }}>
        <ConsoleSidebar />
        <main
          id="content"
          role="main"
          style={{ flex: 1, minWidth: 0 }}
          className={fr.cx("fr-p-4w")}
        >
          {children}
        </main>
      </div>
    </>
  );
}
```

- [ ] **Step 2.5 : Mettre à jour le root layout (titre + RoleProvider)**

Modifier `src/app/layout.tsx` :
- Changer `title` en `"Console LaSuite"`
- Changer `description` en `"Administration de la suite collaborative"`
- Importer `RoleProvider` depuis `@/contexts/role-context`
- Wrapper `{children}` avec `<RoleProvider>{children}</RoleProvider>` (dans `<body>` après `<DsfrProvider>`)
- Retirer le `<header>`, `<main>`, `<footer>` existants (ils seront dans les layouts enfants)

Le layout racine doit ressembler à :

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { DsfrProvider, StartDsfrOnHydration } from "@/lib/dsfr/DsfrProvider";
import { getHtmlAttributes } from "@/lib/dsfr/getHtmlAttributes";
import { RoleProvider } from "@/contexts/role-context";

export const metadata: Metadata = {
  title: "Console LaSuite",
  description: "Administration de la suite collaborative",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  const lang = "fr";
  return (
    <html {...getHtmlAttributes({ lang })}>
      <head>
        <link rel="stylesheet" href="/dsfr/dsfr.min.css" />
        <link rel="stylesheet" href="/dsfr/utility/icons/icons.min.css" />
      </head>
      <body>
        <DsfrProvider lang={lang}>
          <a className="fr-skiplinks" href="#content">
            Aller au contenu
          </a>
          <RoleProvider>
            {children}
          </RoleProvider>
          <StartDsfrOnHydration />
        </DsfrProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2.6 : Mettre à jour page.tsx pour rediriger vers /organisation**

```tsx
// src/app/page.tsx
import { redirect } from "next/navigation";

export default function HomePage(): never {
  redirect("/organisation");
}
```

- [ ] **Step 2.7 : Test de navigation**

```typescript
// tests/navigation.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("redirects / to /organisation", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/organisation/);
  });

  test("shows console sidebar with nav items", async ({ page }) => {
    await page.goto("/organisation");
    await expect(page.getByRole("link", { name: "Organisation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Groupes" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Usagers" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Messagerie" })).toBeVisible();
  });

  test("shows LaSuite header with role toggle", async ({ page }) => {
    await page.goto("/organisation");
    await expect(page.getByText("Console LaSuite")).toBeVisible();
    await expect(page.getByRole("button", { name: /Vue :/ })).toBeVisible();
  });

  test("can navigate to each section", async ({ page }) => {
    await page.goto("/organisation");
    await page.getByRole("link", { name: "Groupes" }).click();
    await expect(page).toHaveURL(/\/groupes/);
    await page.getByRole("link", { name: "Usagers" }).click();
    await expect(page).toHaveURL(/\/usagers/);
  });
});
```

- [ ] **Step 2.8 : Lancer `npm run dev` et vérifier que la navigation fonctionne**

```bash
cd /Users/dinum-327779/Documents/GitHub/console-proto-dinum
npm run dev
```

Vérifier http://localhost:3000 : doit rediriger vers `/organisation` et afficher le header + sidebar.

- [ ] **Step 2.9 : Lancer les tests de navigation**

```bash
npx playwright test tests/navigation.spec.ts
```

Expected: 4 tests passent (les pages `/groupes`, `/usagers` etc. renvoient 404 pour l'instant — c'est OK si la navigation elle-même fonctionne).

- [ ] **Step 2.10 : Commit**

```bash
git add src/contexts/ src/components/layout/ "src/app/(console)/layout.tsx" src/app/layout.tsx src/app/page.tsx tests/navigation.spec.ts
git commit -m "feat: add console layout with header, sidebar and role context"
```

---

## Task 3 : Page Organisation

**Files:**
- Create: `src/app/(console)/organisation/page.tsx`
- Create: `src/components/organisation/organisation-page.tsx`

La page Organisation affiche et permet de modifier :
- Informations générales (nom, domaines, date de création)
- Provisionnement (automatique / invitation / validation) — radio buttons
- Partage externe (3 niveaux) — radio buttons
- Sécurité (2FA, chiffrement) — toggle switches
- Messagerie & Calendrier — toggle switch
- Boutons Enregistrer / Annuler (actifs uniquement quand il y a des changements)

Toute la page est SUPER_ADMIN uniquement.

- [ ] **Step 3.1 : Créer le composant page Organisation**

```tsx
// src/components/organisation/organisation-page.tsx
"use client";
import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { RadioButtons } from "@codegouvfr/react-dsfr/RadioButtons";
import { ToggleSwitch } from "@codegouvfr/react-dsfr/ToggleSwitch";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Alert } from "@codegouvfr/react-dsfr/Alert";
import { mockOrganisation } from "@/data/mock-organisation";
import type { Organisation } from "@/data/types";

export function OrganisationPage(): React.ReactElement {
  const [org, setOrg] = useState<Organisation>(mockOrganisation);
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);

  function update<K extends keyof Organisation>(key: K, value: Organisation[K]): void {
    setOrg((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
    setSaved(false);
  }

  function handleSave(): void {
    // Simulation sauvegarde (mock — pas de vraie DB)
    setDirty(false);
    setSaved(true);
  }

  function handleCancel(): void {
    setOrg(mockOrganisation);
    setDirty(false);
    setSaved(false);
  }

  return (
    <div>
      <div className={fr.cx("fr-mb-4w")}>
        <h1>Organisation</h1>
        <p className={fr.cx("fr-text--lead")}>{org.nom}</p>
      </div>

      {saved && (
        <Alert
          className={fr.cx("fr-mb-4w")}
          severity="success"
          title="Paramètres enregistrés"
          description="Les modifications ont été sauvegardées."
          small
        />
      )}

      {/* Informations générales */}
      <section className={fr.cx("fr-mb-6w")}>
        <h2 className={fr.cx("fr-h4")}>Informations générales</h2>
        <dl className="fr-grid-row fr-grid-row--gutters">
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Nom</dt>
            <dd>{org.nom}</dd>
          </div>
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Domaines</dt>
            <dd>{org.domaines.join(", ")}</dd>
          </div>
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Date de création</dt>
            <dd>{new Date(org.dateCreation).toLocaleDateString("fr-FR")}</dd>
          </div>
        </dl>
      </section>

      {/* Provisionnement */}
      <section className={fr.cx("fr-mb-6w")}>
        <RadioButtons
          legend="Provisionnement des agents"
          hintText="Choisissez comment les agents rejoignent votre espace"
          options={[
            { label: "Automatique — tout agent avec un domaine vérifié est ajouté", nativeInputProps: { value: "automatique", checked: org.provisionnement === "automatique", onChange: () => update("provisionnement", "automatique") } },
            { label: "Sur invitation — les agents rejoignent uniquement sur invitation", nativeInputProps: { value: "invitation", checked: org.provisionnement === "invitation", onChange: () => update("provisionnement", "invitation") } },
            { label: "Sur validation — les demandes d'accès sont soumises à validation", nativeInputProps: { value: "validation", checked: org.provisionnement === "validation", onChange: () => update("provisionnement", "validation") } },
          ]}
          name="provisionnement"
        />
      </section>

      {/* Partage externe */}
      <section className={fr.cx("fr-mb-6w")}>
        <RadioButtons
          legend="Partage et collaboration externe"
          hintText="Définissez le niveau de collaboration avec les utilisateurs extérieurs"
          options={[
            { label: "Ouvert — collaboration avec tous types d'utilisateurs", nativeInputProps: { value: "0", checked: org.partageExterne.niveauRestriction === 0, onChange: () => update("partageExterne", { niveauRestriction: 0 }) } },
            { label: "Limité — pas de collaboration avec le secteur privé", nativeInputProps: { value: "1", checked: org.partageExterne.niveauRestriction === 1, onChange: () => update("partageExterne", { niveauRestriction: 1 }) } },
            { label: "Restreint — collaboration uniquement avec des comptes ProConnect", nativeInputProps: { value: "2", checked: org.partageExterne.niveauRestriction === 2, onChange: () => update("partageExterne", { niveauRestriction: 2 }) } },
          ]}
          name="partage-externe"
        />
      </section>

      {/* Sécurité */}
      <section className={fr.cx("fr-mb-6w")}>
        <h2 className={fr.cx("fr-h4")}>Sécurité</h2>
        <div className={fr.cx("fr-mb-3w")}>
          <ToggleSwitch
            label="Double authentification (2FA)"
            helperText="Oblige tous les agents à activer la 2FA"
            checked={org.securite.twoFactorEnabled}
            onChange={(checked) => update("securite", { ...org.securite, twoFactorEnabled: checked })}
            showCheckedHint
          />
        </div>
        <ToggleSwitch
          label="Chiffrement de bout en bout"
          helperText="Chiffre les messages et fichiers de l'organisation"
          checked={org.securite.encryptionEnabled}
          onChange={(checked) => update("securite", { ...org.securite, encryptionEnabled: checked })}
          showCheckedHint
        />
      </section>

      {/* Messagerie & Calendrier */}
      <section className={fr.cx("fr-mb-6w")}>
        <h2 className={fr.cx("fr-h4")}>Messagerie & Calendrier</h2>
        <ToggleSwitch
          label="Activer LaSuite Messagerie et Calendrier"
          helperText="Donne accès à la messagerie et au calendrier pour votre organisation"
          checked={org.messagerieCalendrier.active}
          onChange={(checked) => update("messagerieCalendrier", { active: checked })}
          showCheckedHint
        />
      </section>

      {/* Actions */}
      <div className={fr.cx("fr-btns-group", "fr-btns-group--inline")}>
        <Button onClick={handleSave} disabled={!dirty}>
          Enregistrer les modifications
        </Button>
        <Button priority="secondary" onClick={handleCancel} disabled={!dirty}>
          Annuler
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3.2 : Créer la route App Router**

```tsx
// src/app/(console)/organisation/page.tsx
import { OrganisationPage } from "@/components/organisation/organisation-page";

export const metadata = { title: "Organisation — Console LaSuite" };

export default function Page(): React.ReactElement {
  return <OrganisationPage />;
}
```

- [ ] **Step 3.3 : Écrire le test E2E organisation**

```typescript
// tests/organisation.spec.ts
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
    await expect(page.getByRole("button", { name: "Enregistrer les modifications" })).toBeDisabled();
    await expect(page.getByRole("button", { name: "Annuler" })).toBeDisabled();
  });

  test("peut modifier le provisionnement et enregistrer", async ({ page }) => {
    await page.goto("/organisation");
    await page.getByRole("radio", { name: /Sur validation/ }).click();
    await expect(page.getByRole("button", { name: "Enregistrer les modifications" })).toBeEnabled();
    await page.getByRole("button", { name: "Enregistrer les modifications" }).click();
    await expect(page.getByText("Paramètres enregistrés")).toBeVisible();
  });

  test("peut annuler les modifications", async ({ page }) => {
    await page.goto("/organisation");
    await page.getByRole("radio", { name: /Automatique/ }).click();
    await page.getByRole("button", { name: "Annuler" }).click();
    await expect(page.getByRole("button", { name: "Enregistrer les modifications" })).toBeDisabled();
  });
});
```

- [ ] **Step 3.4 : Lancer les tests organisation**

```bash
npx playwright test tests/organisation.spec.ts
```

Expected: 4 tests passent.

- [ ] **Step 3.5 : Commit**

```bash
git add "src/app/(console)/organisation/" src/components/organisation/ tests/organisation.spec.ts
git commit -m "feat: add organisation page with settings and toggles"
```

---

## Task 4 : Page Usagers

**Files:**
- Create: `src/app/(console)/usagers/page.tsx`
- Create: `src/components/usagers/usagers-page.tsx`
- Create: `src/components/usagers/usager-detail-sheet.tsx`
- Create: `src/components/shared/status-badge.tsx`

Features :
- Liste des usagers (triable par nom, statut, dernière connexion)
- Filtres : statut (ACTIVE/INVITE/DESACTIVE), utilisateurs externes
- Recherche par nom/email
- Pagination 25 par page
- Panneau détail latéral (click sur un usager)
- Actions : renvoyer invitation (INVITE), désactiver (ACTIVE)

- [ ] **Step 4.1 : Créer le composant StatusBadge partagé**

```tsx
// src/components/shared/status-badge.tsx
import { Badge } from "@codegouvfr/react-dsfr/Badge";
import type { UsagerStatut } from "@/data/types";

const STATUS_CONFIG: Record<UsagerStatut, { label: string; severity: "success" | "warning" | "error" | "info" }> = {
  ACTIVE: { label: "Actif", severity: "success" },
  INVITE: { label: "Invité", severity: "warning" },
  DESACTIVE: { label: "Désactivé", severity: "error" },
};

export function StatusBadge({ statut }: { statut: UsagerStatut }): React.ReactElement {
  const config = STATUS_CONFIG[statut];
  return <Badge severity={config.severity} small>{config.label}</Badge>;
}
```

- [ ] **Step 4.2 : Créer le panneau détail usager**

```tsx
// src/components/usagers/usager-detail-sheet.tsx
"use client";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Tag } from "@codegouvfr/react-dsfr/Tag";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Usager } from "@/data/types";
import { mockGroupes } from "@/data/mock-groupes";
import { mockRessources } from "@/data/mock-ressources";

interface Props {
  usager: Usager;
  onClose: () => void;
}

const APP_LABELS: Record<string, string> = {
  docs: "Docs", fichiers: "Fichiers", tchap: "Tchap",
  grist: "Grist", visio: "Visio", calendrier: "Calendrier",
};

export function UsagerDetailSheet({ usager, onClose }: Props): React.ReactElement {
  const userGroupes = mockGroupes.filter((g) => usager.groupeIds.includes(g.id));
  const userRessources = mockRessources.filter((r) => usager.groupeIds.includes(r.groupeId));

  return (
    <aside
      style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 480,
        background: "var(--background-default-grey)", zIndex: 100,
        borderLeft: "1px solid var(--border-default-grey)", overflowY: "auto",
      }}
      aria-label={`Détail de ${usager.prenom} ${usager.nom}`}
    >
      <div className={fr.cx("fr-p-4w")}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }} className={fr.cx("fr-mb-3w")}>
          <div>
            <h2 className={fr.cx("fr-h4", "fr-mb-1w")}>{usager.prenom} {usager.nom}</h2>
            <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>{usager.email}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <StatusBadge statut={usager.statut} />
              {usager.userType === "EXTERNE" && (
                <span className={fr.cx("fr-badge", "fr-badge--sm", "fr-badge--info")}>Externe</span>
              )}
            </div>
          </div>
          <Button
            iconId="fr-icon-close-line"
            priority="tertiary no outline"
            title="Fermer"
            onClick={onClose}
          />
        </div>

        <dl className={fr.cx("fr-mb-4w")}>
          <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Dernière connexion</dt>
          <dd className={fr.cx("fr-mb-2w")}>
            {usager.derniereConnexion
              ? new Date(usager.derniereConnexion).toLocaleDateString("fr-FR")
              : "Jamais connecté"}
          </dd>
          <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Membre depuis</dt>
          <dd>{new Date(usager.dateCreation).toLocaleDateString("fr-FR")}</dd>
        </dl>

        <section className={fr.cx("fr-mb-4w")}>
          <h3 className={fr.cx("fr-h6")}>Groupes ({userGroupes.length})</h3>
          {userGroupes.length === 0 ? (
            <p className={fr.cx("fr-text--sm")}>Aucun groupe</p>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {userGroupes.map((g) => (
                <Tag key={g.id}>{g.nom}</Tag>
              ))}
            </div>
          )}
        </section>

        <section className={fr.cx("fr-mb-4w")}>
          <h3 className={fr.cx("fr-h6")}>Ressources ({userRessources.length})</h3>
          {userRessources.length === 0 ? (
            <p className={fr.cx("fr-text--sm")}>Aucune ressource</p>
          ) : (
            <ul className={fr.cx("fr-raw-list")}>
              {userRessources.map((r) => (
                <li key={r.id} className={fr.cx("fr-mb-1w")}>
                  <span className={fr.cx("fr-text--sm")}>
                    <strong>{APP_LABELS[r.app]}</strong> — {r.nom} ({r.role})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {usager.statut === "INVITE" && (
          <Button iconId="fr-icon-mail-line" iconPosition="left" priority="secondary" size="small">
            Renvoyer l&apos;invitation
          </Button>
        )}
        {usager.statut === "ACTIVE" && (
          <Button iconId="fr-icon-lock-line" iconPosition="left" priority="tertiary" size="small">
            Désactiver le compte
          </Button>
        )}
      </div>
    </aside>
  );
}
```

- [ ] **Step 4.3 : Créer le composant UsagersPage**

```tsx
// src/components/usagers/usagers-page.tsx
"use client";
import { useState, useMemo } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { SearchBar } from "@codegouvfr/react-dsfr/SearchBar";
import { Select } from "@codegouvfr/react-dsfr/Select";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Pagination } from "@codegouvfr/react-dsfr/Pagination";
import { StatusBadge } from "@/components/shared/status-badge";
import { UsagerDetailSheet } from "./usager-detail-sheet";
import { mockUsagers } from "@/data/mock-usagers";
import { mockGroupes } from "@/data/mock-groupes";
import type { Usager, UsagerStatut } from "@/data/types";

const PAGE_SIZE = 10;

export function UsagersPage(): React.ReactElement {
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState<UsagerStatut | "">("");
  const [filterExterne, setFilterExterne] = useState(false);
  const [selectedUsager, setSelectedUsager] = useState<Usager | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return mockUsagers.filter((u) => {
      const matchSearch =
        !search ||
        `${u.prenom} ${u.nom} ${u.email}`.toLowerCase().includes(search.toLowerCase());
      const matchStatut = !filterStatut || u.statut === filterStatut;
      const matchExterne = !filterExterne || u.userType === "EXTERNE";
      return matchSearch && matchStatut && matchExterne;
    });
  }, [search, filterStatut, filterExterne]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function formatDate(dateStr: string | null): string {
    if (!dateStr) return "Jamais";
    return new Date(dateStr).toLocaleDateString("fr-FR");
  }

  function getGroupNames(groupeIds: string[]): string {
    return groupeIds
      .map((id) => mockGroupes.find((g) => g.id === id)?.nom ?? id)
      .slice(0, 2)
      .join(", ") + (groupeIds.length > 2 ? ` +${groupeIds.length - 2}` : "");
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }} className={fr.cx("fr-mb-4w")}>
        <div>
          <h1>Usagers</h1>
          <p className={fr.cx("fr-text--lead")}>{mockUsagers.length} agents dans l&apos;organisation</p>
        </div>
        <Button iconId="fr-icon-user-add-line" iconPosition="left">
          Inviter des agents
        </Button>
      </div>

      {/* Filtres */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }} className={fr.cx("fr-mb-3w")}>
        <div style={{ flex: "1 1 280px" }}>
          <SearchBar
            label="Rechercher un agent"
            onButtonClick={setSearch}
            nativeInputProps={{
              placeholder: "Nom, prénom ou email",
              value: search,
              onChange: (e) => { setSearch(e.target.value); setPage(1); },
            }}
          />
        </div>
        <div style={{ width: 200 }}>
          <Select
            label="Statut"
            nativeSelectProps={{
              value: filterStatut,
              onChange: (e) => { setFilterStatut(e.target.value as UsagerStatut | ""); setPage(1); },
            }}
          >
            <option value="">Tous les statuts</option>
            <option value="ACTIVE">Actif</option>
            <option value="INVITE">Invité</option>
            <option value="DESACTIVE">Désactivé</option>
          </Select>
        </div>
        <div style={{ alignSelf: "flex-end", paddingBottom: 4 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input
              type="checkbox"
              className="fr-checkbox-group__input"
              checked={filterExterne}
              onChange={(e) => { setFilterExterne(e.target.checked); setPage(1); }}
            />
            <span className={fr.cx("fr-text--sm")}>Utilisateurs externes uniquement</span>
          </label>
        </div>
      </div>

      {/* Résultats */}
      <p className={fr.cx("fr-text--sm", "fr-mb-2w")}>
        {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Tableau */}
      <div className="fr-table fr-table--layout-fixed" style={{ overflowX: "auto" }}>
        <table>
          <caption className="fr-sr-only">Liste des usagers</caption>
          <thead>
            <tr>
              <th scope="col">Nom</th>
              <th scope="col">Statut</th>
              <th scope="col">Type</th>
              <th scope="col">Groupes</th>
              <th scope="col">Dernière connexion</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center" }}>
                  <p className={fr.cx("fr-py-4w")}>Aucun usager trouvé</p>
                </td>
              </tr>
            ) : (
              paginated.map((usager) => (
                <tr
                  key={usager.id}
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedUsager(usager)}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedUsager(usager)}
                >
                  <td>
                    <button
                      className="fr-link fr-link--sm"
                      onClick={(e) => { e.stopPropagation(); setSelectedUsager(usager); }}
                    >
                      {usager.prenom} {usager.nom}
                    </button>
                    <br />
                    <span className={fr.cx("fr-text--xs", "fr-text--mention-grey")}>{usager.email}</span>
                  </td>
                  <td><StatusBadge statut={usager.statut} /></td>
                  <td>
                    <span className={fr.cx("fr-text--sm")}>
                      {usager.userType === "EXTERNE" ? "Externe" : "Interne"}
                    </span>
                  </td>
                  <td>
                    <span className={fr.cx("fr-text--sm")}>
                      {usager.groupeIds.length === 0 ? "—" : getGroupNames(usager.groupeIds)}
                    </span>
                  </td>
                  <td>
                    <span className={fr.cx("fr-text--sm")}>{formatDate(usager.derniereConnexion)}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={fr.cx("fr-mt-3w")}>
          <Pagination
            count={totalPages}
            defaultPage={page}
            getPageLinkProps={(pageNum) => ({
              onClick: (e) => { e.preventDefault(); setPage(pageNum); },
              href: "#",
            })}
          />
        </div>
      )}

      {/* Panneau détail */}
      {selectedUsager && (
        <UsagerDetailSheet
          usager={selectedUsager}
          onClose={() => setSelectedUsager(null)}
        />
      )}
    </div>
  );
}
```

- [ ] **Step 4.4 : Créer la route App Router**

```tsx
// src/app/(console)/usagers/page.tsx
import { UsagersPage } from "@/components/usagers/usagers-page";

export const metadata = { title: "Usagers — Console LaSuite" };

export default function Page(): React.ReactElement {
  return <UsagersPage />;
}
```

- [ ] **Step 4.5 : Écrire les tests E2E usagers**

```typescript
// tests/usagers.spec.ts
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
    await expect(page.getByRole("complementary", { name: /Détail de Sarah Najar/ })).toBeVisible();
    await expect(page.getByText("sarah.najar@sante.gouv.fr")).toBeVisible();
  });

  test("peut fermer le panneau détail", async ({ page }) => {
    await page.goto("/usagers");
    await page.getByRole("button", { name: "Sarah Najar" }).click();
    await page.getByRole("button", { name: "Fermer" }).click();
    await expect(page.getByRole("complementary")).not.toBeVisible();
  });
});
```

- [ ] **Step 4.6 : Lancer les tests usagers**

```bash
npx playwright test tests/usagers.spec.ts
```

Expected: 5 tests passent.

- [ ] **Step 4.7 : Commit**

```bash
git add "src/app/(console)/usagers/" src/components/usagers/ src/components/shared/status-badge.tsx tests/usagers.spec.ts
git commit -m "feat: add usagers page with list, filters, search and detail panel"
```

---

## Task 5 : Page Groupes

**Files:**
- Create: `src/app/(console)/groupes/page.tsx`
- Create: `src/components/groupes/groupes-page.tsx`
- Create: `src/components/groupes/groupe-detail-panel.tsx`
- Create: `src/components/shared/app-badge.tsx`

Features :
- Liste des groupes (nom, membres count, email)
- Bouton Créer un groupe (modale avec nom + email auto-généré)
- Panneau latéral détail groupe : membres par rôle, ressources, demandes d'adhésion
- Badge groupe de base (Agents)

- [ ] **Step 5.1 : Créer le badge app partagé**

```tsx
// src/components/shared/app-badge.tsx
import type { AppId } from "@/data/types";

const APP_CONFIG: Record<AppId, { label: string; bg: string; color: string; letter: string }> = {
  docs: { label: "Docs", bg: "#0063CB", color: "#fff", letter: "D" },
  fichiers: { label: "Fichiers", bg: "#16A34A", color: "#fff", letter: "F" },
  tchap: { label: "Tchap", bg: "#9333EA", color: "#fff", letter: "T" },
  grist: { label: "Grist", bg: "#EA580C", color: "#fff", letter: "G" },
  visio: { label: "Visio", bg: "#0891B2", color: "#fff", letter: "V" },
  calendrier: { label: "Calendrier", bg: "#BE185D", color: "#fff", letter: "C" },
};

export function AppBadge({ app }: { app: AppId }): React.ReactElement {
  const config = APP_CONFIG[app];
  return (
    <span
      title={config.label}
      aria-label={config.label}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 28, height: 28, borderRadius: 6, background: config.bg,
        color: config.color, fontWeight: 700, fontSize: 12,
      }}
    >
      {config.letter}
    </span>
  );
}
```

- [ ] **Step 5.2 : Créer le panneau détail groupe**

```tsx
// src/components/groupes/groupe-detail-panel.tsx
"use client";
import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Tabs } from "@codegouvfr/react-dsfr/Tabs";
import { Badge } from "@codegouvfr/react-dsfr/Badge";
import { AppBadge } from "@/components/shared/app-badge";
import type { Groupe } from "@/data/types";
import { mockGroupeMembres } from "@/data/mock-groupes";
import { mockUsagers } from "@/data/mock-usagers";
import { mockRessources } from "@/data/mock-ressources";
import { mockDemandesAdhesion } from "@/data/mock-activite";

interface Props {
  groupe: Groupe;
  onClose: () => void;
}

export function GroupeDetailPanel({ groupe, onClose }: Props): React.ReactElement {
  const membres = mockGroupeMembres.filter((m) => m.groupeId === groupe.id);
  const ressources = mockRessources.filter((r) => r.groupeId === groupe.id);
  const demandes = mockDemandesAdhesion.filter((d) => d.groupeId === groupe.id);

  const admins = membres.filter((m) => m.role === "administration");
  const coords = membres.filter((m) => m.role === "coordination");
  const simples = membres.filter((m) => m.role === "membre");

  function getUserName(userId: string): string {
    const u = mockUsagers.find((u) => u.id === userId);
    return u ? `${u.prenom} ${u.nom}` : userId;
  }

  return (
    <aside
      style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 520,
        background: "var(--background-default-grey)", zIndex: 100,
        borderLeft: "1px solid var(--border-default-grey)", overflowY: "auto",
      }}
      aria-label={`Détail du groupe ${groupe.nom}`}
    >
      <div className={fr.cx("fr-p-4w")}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }} className={fr.cx("fr-mb-3w")}>
          <div>
            <h2 className={fr.cx("fr-h4", "fr-mb-1w")}>{groupe.nom}</h2>
            <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>{groupe.email}</p>
            {groupe.description && (
              <p className={fr.cx("fr-text--sm", "fr-text--mention-grey")}>{groupe.description}</p>
            )}
            {groupe.isBaseGroup && (
              <Badge severity="info" small className={fr.cx("fr-mt-1w")}>Groupe de base</Badge>
            )}
          </div>
          <Button
            iconId="fr-icon-close-line"
            priority="tertiary no outline"
            title="Fermer"
            onClick={onClose}
          />
        </div>

        <Tabs
          tabs={[
            {
              label: `Membres (${membres.length})`,
              content: (
                <div className={fr.cx("fr-pt-2w")}>
                  {admins.length > 0 && (
                    <section className={fr.cx("fr-mb-3w")}>
                      <h3 className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>Propriétaires</h3>
                      <ul className={fr.cx("fr-raw-list")}>
                        {admins.map((m) => (
                          <li key={m.usagerId} className={fr.cx("fr-text--sm", "fr-mb-1w")}>
                            {getUserName(m.usagerId)}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {coords.length > 0 && (
                    <section className={fr.cx("fr-mb-3w")}>
                      <h3 className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>Administrateurs</h3>
                      <ul className={fr.cx("fr-raw-list")}>
                        {coords.map((m) => (
                          <li key={m.usagerId} className={fr.cx("fr-text--sm", "fr-mb-1w")}>
                            {getUserName(m.usagerId)}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {simples.length > 0 && (
                    <section className={fr.cx("fr-mb-3w")}>
                      <h3 className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>Membres</h3>
                      <ul className={fr.cx("fr-raw-list")}>
                        {simples.map((m) => (
                          <li key={m.usagerId} className={fr.cx("fr-text--sm", "fr-mb-1w")}>
                            {getUserName(m.usagerId)}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {membres.length === 0 && (
                    <p className={fr.cx("fr-text--sm")}>Aucun membre</p>
                  )}
                </div>
              ),
            },
            {
              label: `Ressources (${ressources.length})`,
              content: (
                <div className={fr.cx("fr-pt-2w")}>
                  {ressources.length === 0 ? (
                    <p className={fr.cx("fr-text--sm")}>Aucune ressource</p>
                  ) : (
                    <ul className={fr.cx("fr-raw-list")}>
                      {ressources.map((r) => (
                        <li key={r.id} style={{ display: "flex", alignItems: "center", gap: 10 }} className={fr.cx("fr-mb-2w")}>
                          <AppBadge app={r.app} />
                          <div>
                            <p className={fr.cx("fr-text--sm", "fr-mb-0")}>{r.nom}</p>
                            <p className={fr.cx("fr-text--xs", "fr-text--mention-grey", "fr-mb-0")}>{r.role}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ),
            },
            {
              label: `Demandes (${demandes.length})`,
              content: (
                <div className={fr.cx("fr-pt-2w")}>
                  {demandes.length === 0 ? (
                    <p className={fr.cx("fr-text--sm")}>Aucune demande en attente</p>
                  ) : (
                    demandes.map((d) => (
                      <div key={d.id} className={fr.cx("fr-mb-3w")} style={{ borderBottom: "1px solid var(--border-default-grey)", paddingBottom: 16 }}>
                        <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-0")}>{d.prenom} {d.nom}</p>
                        <p className={fr.cx("fr-text--xs", "fr-text--mention-grey", "fr-mb-1w")}>{d.email}</p>
                        {d.message && <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>&laquo; {d.message} &raquo;</p>}
                        <div style={{ display: "flex", gap: 8 }}>
                          <Button priority="primary" size="small">Accepter</Button>
                          <Button priority="secondary" size="small">Refuser</Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ),
            },
          ]}
        />
      </div>
    </aside>
  );
}
```

- [ ] **Step 5.3 : Créer le composant GroupesPage**

```tsx
// src/components/groupes/groupes-page.tsx
"use client";
import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Input } from "@codegouvfr/react-dsfr/Input";
import { Badge } from "@codegouvfr/react-dsfr/Badge";
import { createModal } from "@codegouvfr/react-dsfr/Modal";
import { GroupeDetailPanel } from "./groupe-detail-panel";
import { mockGroupes } from "@/data/mock-groupes";
import type { Groupe } from "@/data/types";

const createGroupeModal = createModal({ id: "create-groupe-modal", isOpenedByDefault: false });

export function GroupesPage(): React.ReactElement {
  const [selectedGroupe, setSelectedGroupe] = useState<Groupe | null>(null);
  const [newGroupeNom, setNewGroupeNom] = useState("");

  function slugify(nom: string): string {
    return nom
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  const emailPreview = newGroupeNom
    ? `${slugify(newGroupeNom)}@sante.gouv.fr`
    : "";

  const regularGroupes = mockGroupes.filter((g) => !g.isBaseGroup);
  const baseGroupes = mockGroupes.filter((g) => g.isBaseGroup);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }} className={fr.cx("fr-mb-4w")}>
        <div>
          <h1>Groupes</h1>
          <p className={fr.cx("fr-text--lead")}>{mockGroupes.length} groupes dans l&apos;organisation</p>
        </div>
        <Button iconId="fr-icon-add-line" iconPosition="left" onClick={createGroupeModal.open}>
          Créer un groupe
        </Button>
      </div>

      {/* Liste des groupes */}
      <div className="fr-table fr-table--layout-fixed">
        <table>
          <caption className="fr-sr-only">Liste des groupes</caption>
          <thead>
            <tr>
              <th scope="col">Nom</th>
              <th scope="col">Email</th>
              <th scope="col">Membres</th>
              <th scope="col">Type</th>
            </tr>
          </thead>
          <tbody>
            {[...regularGroupes, ...baseGroupes].map((groupe) => (
              <tr
                key={groupe.id}
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedGroupe(groupe)}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelectedGroupe(groupe)}
              >
                <td>
                  <button
                    className="fr-link fr-link--sm"
                    onClick={(e) => { e.stopPropagation(); setSelectedGroupe(groupe); }}
                  >
                    {groupe.nom}
                  </button>
                  {groupe.description && (
                    <>
                      <br />
                      <span className={fr.cx("fr-text--xs", "fr-text--mention-grey")}>{groupe.description}</span>
                    </>
                  )}
                </td>
                <td><span className={fr.cx("fr-text--sm")}>{groupe.email}</span></td>
                <td><span className={fr.cx("fr-text--sm")}>{groupe.membresCount}</span></td>
                <td>
                  {groupe.isBaseGroup ? (
                    <Badge severity="info" small>Groupe de base</Badge>
                  ) : (
                    <Badge small>Standard</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modale créer groupe */}
      <createGroupeModal.Component
        title="Créer un groupe"
        buttons={[
          {
            children: "Annuler",
            priority: "secondary",
            onClick: () => { setNewGroupeNom(""); createGroupeModal.close(); },
          },
          {
            children: "Créer",
            disabled: !newGroupeNom.trim(),
            onClick: () => { setNewGroupeNom(""); createGroupeModal.close(); },
          },
        ]}
      >
        <Input
          label="Nom du groupe"
          hintText="Le nom sera utilisé pour générer l'email du groupe"
          nativeInputProps={{
            value: newGroupeNom,
            onChange: (e) => setNewGroupeNom(e.target.value),
            placeholder: "Ex : Équipe Communication",
          }}
        />
        {emailPreview && (
          <p className={fr.cx("fr-text--sm", "fr-mt-1w")}>
            Email généré : <strong>{emailPreview}</strong>
          </p>
        )}
      </createGroupeModal.Component>

      {/* Panneau détail */}
      {selectedGroupe && (
        <GroupeDetailPanel
          groupe={selectedGroupe}
          onClose={() => setSelectedGroupe(null)}
        />
      )}
    </div>
  );
}
```

- [ ] **Step 5.4 : Créer la route App Router**

```tsx
// src/app/(console)/groupes/page.tsx
import { GroupesPage } from "@/components/groupes/groupes-page";

export const metadata = { title: "Groupes — Console LaSuite" };

export default function Page(): React.ReactElement {
  return <GroupesPage />;
}
```

- [ ] **Step 5.5 : Écrire les tests E2E groupes**

```typescript
// tests/groupes.spec.ts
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
    await expect(page.getByText("Agents")).toBeVisible();
    await expect(page.getByText("Groupe de base")).toBeVisible();
  });

  test("ouvre le panneau détail au clic sur un groupe", async ({ page }) => {
    await page.goto("/groupes");
    await page.getByRole("button", { name: "Équipe Communication" }).click();
    await expect(page.getByRole("complementary", { name: /Détail du groupe Équipe Communication/ })).toBeVisible();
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
```

- [ ] **Step 5.6 : Lancer les tests groupes**

```bash
npx playwright test tests/groupes.spec.ts
```

Expected: 6 tests passent.

- [ ] **Step 5.7 : Commit**

```bash
git add "src/app/(console)/groupes/" src/components/groupes/ src/components/shared/app-badge.tsx tests/groupes.spec.ts
git commit -m "feat: add groupes page with list, detail panel and create modal"
```

---

## Task 6 : Page Messagerie

**Files:**
- Create: `src/app/(console)/messagerie/page.tsx`
- Create: `src/components/messagerie/messagerie-page.tsx`

Features :
- Liste des domaines email avec statut et nombre de boîtes
- Bouton Ajouter un domaine (modale simple)
- Badges de statut (actif, action requise, en attente)

- [ ] **Step 6.1 : Créer le composant MessageriePage**

```tsx
// src/components/messagerie/messagerie-page.tsx
"use client";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Badge } from "@codegouvfr/react-dsfr/Badge";
import { Input } from "@codegouvfr/react-dsfr/Input";
import { createModal } from "@codegouvfr/react-dsfr/Modal";
import { useState } from "react";
import { mockDomainesMail } from "@/data/mock-activite";
import type { DomaineMail } from "@/data/types";

const addDomaineModal = createModal({ id: "add-domaine-modal", isOpenedByDefault: false });

const STATUT_CONFIG: Record<DomaineMail["statut"], { label: string; severity: "success" | "warning" | "info" }> = {
  active: { label: "Actif", severity: "success" },
  action_requise: { label: "Action requise", severity: "warning" },
  en_attente: { label: "En attente", severity: "info" },
};

export function MessageriePage(): React.ReactElement {
  const [nouveauDomaine, setNouveauDomaine] = useState("");

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }} className={fr.cx("fr-mb-4w")}>
        <div>
          <h1>Messagerie</h1>
          <p className={fr.cx("fr-text--lead")}>
            Gestion des domaines email pour LaSuite Messagerie
          </p>
        </div>
        <Button iconId="fr-icon-add-line" iconPosition="left" onClick={addDomaineModal.open}>
          Ajouter un domaine
        </Button>
      </div>

      <div className="fr-table fr-table--layout-fixed">
        <table>
          <caption className="fr-sr-only">Liste des domaines mail</caption>
          <thead>
            <tr>
              <th scope="col">Domaine</th>
              <th scope="col">Boîtes email</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {mockDomainesMail.map((domaine) => {
              const config = STATUT_CONFIG[domaine.statut];
              return (
                <tr key={domaine.id}>
                  <td>
                    <span className={fr.cx("fr-text--sm", "fr-text--bold")}>@{domaine.domaine}</span>
                  </td>
                  <td>
                    <span className={fr.cx("fr-text--sm")}>{domaine.emailCount}</span>
                  </td>
                  <td>
                    <Badge severity={config.severity} small>{config.label}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <addDomaineModal.Component
        title="Ajouter un domaine"
        buttons={[
          {
            children: "Annuler",
            priority: "secondary",
            onClick: () => { setNouveauDomaine(""); addDomaineModal.close(); },
          },
          {
            children: "Ajouter",
            disabled: !nouveauDomaine.trim(),
            onClick: () => { setNouveauDomaine(""); addDomaineModal.close(); },
          },
        ]}
      >
        <Input
          label="Nom de domaine"
          hintText="Ex : education.gouv.fr"
          nativeInputProps={{
            value: nouveauDomaine,
            onChange: (e) => setNouveauDomaine(e.target.value),
            placeholder: "domaine.gouv.fr",
          }}
        />
      </addDomaineModal.Component>
    </div>
  );
}
```

- [ ] **Step 6.2 : Créer la route App Router**

```tsx
// src/app/(console)/messagerie/page.tsx
import { MessageriePage } from "@/components/messagerie/messagerie-page";

export const metadata = { title: "Messagerie — Console LaSuite" };

export default function Page(): React.ReactElement {
  return <MessageriePage />;
}
```

- [ ] **Step 6.3 : Commit**

```bash
git add "src/app/(console)/messagerie/" src/components/messagerie/
git commit -m "feat: add messagerie page with domain list and add modal"
```

---

## Task 7 : Page Mon Compte

**Files:**
- Create: `src/app/mon-compte/page.tsx`
- Create: `src/components/mon-compte/mon-compte-page.tsx`

Features :
- Affiche les infos de l'utilisateur connecté (via useRole)
- Sections : Informations personnelles, Sécurité & connexion, Contacts & groupes
- Actions rapides : modifier le profil, sécurité, appareils

Note : cette page est dans `src/app/mon-compte/` (hors du route group `(console)`) mais utilise quand même le layout console via le header inline.

- [ ] **Step 7.1 : Créer le composant MonComptePage**

```tsx
// src/components/mon-compte/mon-compte-page.tsx
"use client";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Tag } from "@codegouvfr/react-dsfr/Tag";
import { useRole } from "@/contexts/role-context";
import { mockGroupes } from "@/data/mock-groupes";
import { StatusBadge } from "@/components/shared/status-badge";

export function MonComptePage(): React.ReactElement {
  const { currentUser } = useRole();
  const userGroupes = mockGroupes.filter((g) => currentUser.groupeIds.includes(g.id));

  return (
    <div>
      <h1 className={fr.cx("fr-mb-4w")}>Mon compte</h1>

      {/* Profil */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 24, background: "var(--background-alt-grey)", padding: 24, borderRadius: 8 }}
        className={fr.cx("fr-mb-6w")}
      >
        <div
          aria-hidden="true"
          style={{
            width: 72, height: 72, borderRadius: "50%",
            background: "var(--background-action-high-blue-france)",
            color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 700,
          }}
        >
          {currentUser.prenom[0]}{currentUser.nom[0]}
        </div>
        <div>
          <h2 className={fr.cx("fr-h4", "fr-mb-1w")}>
            {currentUser.prenom} {currentUser.nom}
          </h2>
          <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>{currentUser.email}</p>
          <StatusBadge statut={currentUser.statut} />
        </div>
      </div>

      {/* Sections */}
      <div className={fr.cx("fr-grid-row", "fr-grid-row--gutters")}>
        <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
          <div style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24 }}>
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>Informations personnelles</h2>
            <dl>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Prénom</dt>
              <dd className={fr.cx("fr-mb-1w")}>{currentUser.prenom}</dd>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Nom</dt>
              <dd className={fr.cx("fr-mb-1w")}>{currentUser.nom}</dd>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Email</dt>
              <dd className={fr.cx("fr-mb-2w")}>{currentUser.email}</dd>
            </dl>
            <Button priority="secondary" size="small" iconId="fr-icon-edit-line" iconPosition="left">
              Modifier le profil
            </Button>
          </div>
        </div>

        <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
          <div style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24 }}>
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>Sécurité & connexion</h2>
            <ul className={fr.cx("fr-raw-list", "fr-mb-2w")}>
              <li className={fr.cx("fr-mb-1w")}>
                <Button priority="tertiary" size="small" iconId="fr-icon-lock-line" iconPosition="left">
                  Changer le mot de passe
                </Button>
              </li>
              <li className={fr.cx("fr-mb-1w")}>
                <Button priority="tertiary" size="small" iconId="fr-icon-smartphone-line" iconPosition="left">
                  Gérer les appareils
                </Button>
              </li>
              <li>
                <Button priority="tertiary" size="small" iconId="fr-icon-shield-line" iconPosition="left">
                  Double authentification
                </Button>
              </li>
            </ul>
          </div>
        </div>

        <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
          <div style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24 }}>
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>Mes groupes ({userGroupes.length})</h2>
            {userGroupes.length === 0 ? (
              <p className={fr.cx("fr-text--sm")}>Aucun groupe</p>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {userGroupes.map((g) => (
                  <Tag key={g.id}>{g.nom}</Tag>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 7.2 : Créer la route App Router pour Mon Compte**

Cette page doit être dans le layout console (avec header + sidebar). On la met dans `(console)` :

```tsx
// src/app/(console)/mon-compte/page.tsx
import { MonComptePage } from "@/components/mon-compte/mon-compte-page";

export const metadata = { title: "Mon compte — Console LaSuite" };

export default function Page(): React.ReactElement {
  return <MonComptePage />;
}
```

Note : modifier aussi le lien "Mon compte" dans `lasuite-header.tsx` pour pointer vers `/mon-compte`.

- [ ] **Step 7.3 : Commit**

```bash
git add "src/app/(console)/mon-compte/" src/components/mon-compte/
git commit -m "feat: add mon-compte page with user profile and groups"
```

---

## Task 8 : Vérification finale et tests complets

- [ ] **Step 8.1 : Lancer tous les tests Playwright**

```bash
npx playwright test
```

Expected: Tous les tests passent. Si des tests échouent, corriger avant de continuer.

- [ ] **Step 8.2 : Vérifier la navigation entre toutes les pages**

Ouvrir http://localhost:3000 et vérifier manuellement :
- `/` redirige vers `/organisation`
- Le header LaSuite est visible partout
- La sidebar est visible avec les bons items selon le rôle
- Le toggle de rôle dans le header fonctionne (SUPER_ADMIN ↔ AGENT)
- En mode AGENT, Organisation et Messagerie disparaissent de la sidebar
- `/organisation` : toggles fonctionnels, bouton Enregistrer actif après modification
- `/usagers` : liste, filtres, recherche, panneau détail
- `/groupes` : liste, panneau détail, modale création
- `/messagerie` : liste domaines, modale ajout
- `/mon-compte` : profil de Sarah Najar

- [ ] **Step 8.3 : Mettre à jour les pages réglementaires**

Modifier `src/app/mentions-legales/page.tsx`, `src/app/accessibilite/page.tsx`, `src/app/donnees-personnelles/page.tsx` pour qu'elles soient dans le layout console (déplacer dans `src/app/(console)/`).

Créer `src/app/(console)/mentions-legales/page.tsx` :

```tsx
// src/app/(console)/mentions-legales/page.tsx
import { fr } from "@codegouvfr/react-dsfr";

export const metadata = { title: "Mentions légales — Console LaSuite" };

export default function Page(): React.ReactElement {
  return (
    <div className={fr.cx("fr-container", "fr-my-6w")}>
      <h1>Mentions légales</h1>
      <p>Console LaSuite — Direction interministérielle du numérique (DINUM)</p>
      <p>Ce service est un prototype développé dans le cadre de beta.gouv.fr.</p>
    </div>
  );
}
```

- [ ] **Step 8.4 : Commit final**

```bash
git add .
git commit -m "feat: complete LaSuite console proto with all pages and E2E tests"
```

---

## Récapitulatif des pages

| Route | Accès | Description |
|-------|-------|-------------|
| `/` | Tous | Redirect → `/organisation` |
| `/organisation` | SUPER_ADMIN | Paramètres organisation |
| `/groupes` | Tous | Gestion des groupes |
| `/usagers` | Tous | Gestion des usagers |
| `/messagerie` | SUPER_ADMIN | Domaines email |
| `/mon-compte` | Tous | Profil utilisateur |
| `/mentions-legales` | Tous | Page réglementaire |
| `/accessibilite` | Tous | Page réglementaire |
| `/donnees-personnelles` | Tous | Page réglementaire |
