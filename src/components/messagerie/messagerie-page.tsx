"use client";
import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Badge } from "@codegouvfr/react-dsfr/Badge";
import { Input } from "@codegouvfr/react-dsfr/Input";
import { createModal } from "@codegouvfr/react-dsfr/Modal";
import { mockDomainesMail } from "@/data/mock-activite";
import type { DomaineMail } from "@/data/types";

const addDomaineModal = createModal({
  id: "add-domaine-modal",
  isOpenedByDefault: false,
});

const STATUT_CONFIG: Record<
  DomaineMail["statut"],
  { label: string; severity: "success" | "warning" | "info" }
> = {
  active: { label: "Actif", severity: "success" },
  action_requise: { label: "Action requise", severity: "warning" },
  en_attente: { label: "En attente", severity: "info" },
};

export function MessageriePage(): React.ReactElement {
  const [nouveauDomaine, setNouveauDomaine] = useState("");

  return (
    <div>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        className={fr.cx("fr-mb-4w")}
      >
        <div>
          <h1>Messagerie</h1>
          <p className={fr.cx("fr-text--lead")}>
            Gestion des domaines email pour LaSuite Messagerie
          </p>
        </div>
        <Button
          iconId="fr-icon-add-line"
          iconPosition="left"
          onClick={() => addDomaineModal.open()}
        >
          Ajouter un domaine
        </Button>
      </div>

      <div className="fr-table" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%" }}>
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
                    <span className={fr.cx("fr-text--sm", "fr-text--bold")}>
                      @{domaine.domaine}
                    </span>
                  </td>
                  <td>
                    <span className={fr.cx("fr-text--sm")}>{domaine.emailCount}</span>
                  </td>
                  <td>
                    <Badge severity={config.severity} small>
                      {config.label}
                    </Badge>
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
            onClick: () => {
              setNouveauDomaine("");
              addDomaineModal.close();
            },
          },
          {
            children: "Ajouter",
            disabled: !nouveauDomaine.trim(),
            onClick: () => {
              setNouveauDomaine("");
              addDomaineModal.close();
            },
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
