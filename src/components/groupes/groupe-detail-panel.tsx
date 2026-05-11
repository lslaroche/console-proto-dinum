"use client";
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
        position: "fixed",
        top: 0,
        right: 0,
        bottom: 0,
        width: 520,
        background: "var(--background-default-grey)",
        zIndex: 2100,
        borderLeft: "1px solid var(--border-default-grey)",
        overflowY: "auto",
      }}
      aria-label={`Détail du groupe ${groupe.nom}`}
    >
      <div className={fr.cx("fr-p-4w")}>
        <div
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
          className={fr.cx("fr-mb-3w")}
        >
          <div>
            <h2 className={fr.cx("fr-h4", "fr-mb-1w")}>{groupe.nom}</h2>
            <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>{groupe.email}</p>
            {groupe.description && (
              <p className={fr.cx("fr-text--sm", "fr-mb-1w")} style={{ color: "var(--text-mention-grey)" }}>
                {groupe.description}
              </p>
            )}
            {groupe.isBaseGroup && (
              <Badge severity="info" small>
                Groupe de base
              </Badge>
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
                      <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>
                        Propriétaires
                      </p>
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
                      <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>
                        Administrateurs
                      </p>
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
                      <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-1w")}>
                        Membres
                      </p>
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
                        <li
                          key={r.id}
                          style={{ display: "flex", alignItems: "center", gap: 10 }}
                          className={fr.cx("fr-mb-2w")}
                        >
                          <AppBadge app={r.app} />
                          <div>
                            <p className={fr.cx("fr-text--sm", "fr-mb-0")}>{r.nom}</p>
                            <p
                              className={fr.cx("fr-text--xs", "fr-mb-0")}
                              style={{ color: "var(--text-mention-grey)" }}
                            >
                              {r.role}
                            </p>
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
                      <div
                        key={d.id}
                        className={fr.cx("fr-mb-3w")}
                        style={{
                          borderBottom: "1px solid var(--border-default-grey)",
                          paddingBottom: 16,
                        }}
                      >
                        <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-0")}>
                          {d.prenom} {d.nom}
                        </p>
                        <p
                          className={fr.cx("fr-text--xs", "fr-mb-1w")}
                          style={{ color: "var(--text-mention-grey)" }}
                        >
                          {d.email}
                        </p>
                        {d.message && (
                          <p className={fr.cx("fr-text--sm", "fr-mb-1w")}>
                            &laquo; {d.message} &raquo;
                          </p>
                        )}
                        <div style={{ display: "flex", gap: 8 }}>
                          <Button priority="primary" size="small">
                            Accepter
                          </Button>
                          <Button priority="secondary" size="small">
                            Refuser
                          </Button>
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
