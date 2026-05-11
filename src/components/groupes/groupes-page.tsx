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

const createGroupeModal = createModal({
  id: "create-groupe-modal",
  isOpenedByDefault: false,
});

function slugify(nom: string): string {
  return nom
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function GroupesPage(): React.ReactElement {
  const [selectedGroupe, setSelectedGroupe] = useState<Groupe | null>(null);
  const [newGroupeNom, setNewGroupeNom] = useState("");

  const emailPreview = newGroupeNom ? `${slugify(newGroupeNom)}@sante.gouv.fr` : "";

  const regularGroupes = mockGroupes.filter((g) => !g.isBaseGroup);
  const baseGroupes = mockGroupes.filter((g) => g.isBaseGroup);
  const allGroupes = [...regularGroupes, ...baseGroupes];

  return (
    <div>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        className={fr.cx("fr-mb-4w")}
      >
        <div>
          <h1>Groupes</h1>
          <p className={fr.cx("fr-text--lead")}>
            {mockGroupes.length} groupes dans l&apos;organisation
          </p>
        </div>
        <Button
          iconId="fr-icon-add-line"
          iconPosition="left"
          onClick={() => createGroupeModal.open()}
        >
          Créer un groupe
        </Button>
      </div>

      {/* Liste */}
      <div className="fr-table" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%" }}>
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
            {allGroupes.map((groupe) => (
              <tr key={groupe.id}>
                <td>
                  <button
                    className="fr-link fr-text--sm"
                    onClick={() => setSelectedGroupe(groupe)}
                  >
                    {groupe.nom}
                  </button>
                  {groupe.description && (
                    <>
                      <br />
                      <span
                        className={fr.cx("fr-text--xs")}
                        style={{ color: "var(--text-mention-grey)" }}
                      >
                        {groupe.description}
                      </span>
                    </>
                  )}
                </td>
                <td>
                  <span className={fr.cx("fr-text--sm")}>{groupe.email}</span>
                </td>
                <td>
                  <span className={fr.cx("fr-text--sm")}>{groupe.membresCount}</span>
                </td>
                <td>
                  {groupe.isBaseGroup ? (
                    <Badge severity="info" small>
                      Groupe de base
                    </Badge>
                  ) : (
                    <Badge small>Standard</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modale créer un groupe */}
      <createGroupeModal.Component
        title="Créer un groupe"
        buttons={[
          {
            children: "Annuler",
            priority: "secondary",
            onClick: () => {
              setNewGroupeNom("");
              createGroupeModal.close();
            },
          },
          {
            children: "Créer",
            disabled: !newGroupeNom.trim(),
            onClick: () => {
              setNewGroupeNom("");
              createGroupeModal.close();
            },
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
