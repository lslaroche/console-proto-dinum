"use client";
import { fr } from "@codegouvfr/react-dsfr";
import { Badge } from "@codegouvfr/react-dsfr/Badge";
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
  docs: "Docs",
  fichiers: "Fichiers",
  tchap: "Tchap",
  grist: "Grist",
  visio: "Visio",
  calendrier: "Calendrier",
};

export function UsagerDetailSheet({ usager, onClose }: Props): React.ReactElement {
  const userGroupes = mockGroupes.filter((g) => usager.groupeIds.includes(g.id));
  const userRessources = mockRessources.filter((r) => usager.groupeIds.includes(r.groupeId));

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        bottom: 0,
        width: 480,
        background: "var(--background-default-grey)",
        zIndex: 2100,
        borderLeft: "1px solid var(--border-default-grey)",
        overflowY: "auto",
      }}
      aria-label={`Détail de ${usager.prenom} ${usager.nom}`}
    >
      <div className={fr.cx("fr-p-4w")}>
        <div
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
          className={fr.cx("fr-mb-3w")}
        >
          <div>
            <h2 className={fr.cx("fr-h4", "fr-mb-1w")}>
              {usager.prenom} {usager.nom}
            </h2>
            <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>{usager.email}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <StatusBadge statut={usager.statut} />
              {usager.userType === "EXTERNE" && (
                <Badge severity="info" small>
                  Externe
                </Badge>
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
          <Button
            iconId="fr-icon-mail-line"
            iconPosition="left"
            priority="secondary"
            size="small"
          >
            Renvoyer l&apos;invitation
          </Button>
        )}
        {usager.statut === "ACTIVE" && (
          <Button
            iconId="fr-icon-lock-line"
            iconPosition="left"
            priority="tertiary"
            size="small"
          >
            Désactiver le compte
          </Button>
        )}
      </div>
    </aside>
  );
}
