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
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          background: "var(--background-alt-grey)",
          padding: 24,
          borderRadius: 8,
        }}
        className={fr.cx("fr-mb-6w")}
      >
        <div
          aria-hidden="true"
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "var(--background-action-high-blue-france)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 700,
            flexShrink: 0,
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
          <div
            style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24, height: "100%" }}
          >
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>Informations personnelles</h2>
            <dl>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Prénom</dt>
              <dd className={fr.cx("fr-mb-1w")}>{currentUser.prenom}</dd>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Nom</dt>
              <dd className={fr.cx("fr-mb-1w")}>{currentUser.nom}</dd>
              <dt className={fr.cx("fr-text--sm", "fr-text--bold")}>Email</dt>
              <dd className={fr.cx("fr-mb-2w")}>{currentUser.email}</dd>
            </dl>
            <Button
              priority="secondary"
              size="small"
              iconId="fr-icon-edit-line"
              iconPosition="left"
            >
              Modifier le profil
            </Button>
          </div>
        </div>

        <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
          <div
            style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24, height: "100%" }}
          >
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>Sécurité & connexion</h2>
            <ul className={fr.cx("fr-raw-list", "fr-mb-2w")}>
              <li className={fr.cx("fr-mb-1w")}>
                <Button
                  priority="tertiary"
                  size="small"
                  iconId="fr-icon-lock-line"
                  iconPosition="left"
                >
                  Changer le mot de passe
                </Button>
              </li>
              <li className={fr.cx("fr-mb-1w")}>
                <Button
                  priority="tertiary"
                  size="small"
                  iconId="fr-icon-smartphone-line"
                  iconPosition="left"
                >
                  Gérer les appareils
                </Button>
              </li>
              <li>
                <Button
                  priority="tertiary"
                  size="small"
                  iconId="fr-icon-shield-line"
                  iconPosition="left"
                >
                  Double authentification
                </Button>
              </li>
            </ul>
          </div>
        </div>

        <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
          <div
            style={{ border: "1px solid var(--border-default-grey)", borderRadius: 8, padding: 24, height: "100%" }}
          >
            <h2 className={fr.cx("fr-h5", "fr-mb-2w")}>
              Mes groupes ({userGroupes.length})
            </h2>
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
