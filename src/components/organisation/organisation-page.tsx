"use client";
import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { ToggleSwitch } from "@codegouvfr/react-dsfr/ToggleSwitch";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Alert } from "@codegouvfr/react-dsfr/Alert";
import { mockOrganisation } from "@/data/mock-organisation";
import type { Organisation, ModeProvisionnement, NiveauPartageExterne } from "@/data/types";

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
        <div className={fr.cx("fr-grid-row", "fr-grid-row--gutters")}>
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-0")}>Nom</p>
            <p>{org.nom}</p>
          </div>
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-0")}>Domaines</p>
            <p>{org.domaines.join(", ")}</p>
          </div>
          <div className={fr.cx("fr-col-12", "fr-col-md-4")}>
            <p className={fr.cx("fr-text--sm", "fr-text--bold", "fr-mb-0")}>Date de création</p>
            <p>{new Date(org.dateCreation).toLocaleDateString("fr-FR")}</p>
          </div>
        </div>
      </section>

      {/* Provisionnement */}
      <section className={fr.cx("fr-mb-6w")}>
        <fieldset className="fr-fieldset" id="fieldset-provisionnement">
          <legend className="fr-fieldset__legend fr-text--regular" id="fieldset-provisionnement-legend">
            Provisionnement des agents
            <span className="fr-hint-text">Choisissez comment les agents rejoignent votre espace</span>
          </legend>
          <div className="fr-fieldset__content">
            {(
              [
                { value: "automatique", label: "Automatique — tout agent avec un domaine vérifié est ajouté" },
                { value: "invitation", label: "Sur invitation — les agents rejoignent uniquement sur invitation" },
                { value: "validation", label: "Sur validation — les demandes d'accès sont soumises à validation" },
              ] as { value: ModeProvisionnement; label: string }[]
            ).map(({ value, label }) => (
              <div key={value} className="fr-radio-group">
                <input
                  type="radio"
                  id={`provisionnement-${value}`}
                  name="provisionnement"
                  value={value}
                  checked={org.provisionnement === value}
                  onChange={() => update("provisionnement", value)}
                  style={{ opacity: 1, position: "static", width: "auto", height: "auto" }}
                />
                <label className="fr-label" htmlFor={`provisionnement-${value}`}>
                  {label}
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      </section>

      {/* Partage externe */}
      <section className={fr.cx("fr-mb-6w")}>
        <fieldset className="fr-fieldset" id="fieldset-partage-externe">
          <legend className="fr-fieldset__legend fr-text--regular" id="fieldset-partage-externe-legend">
            Partage et collaboration externe
            <span className="fr-hint-text">Définissez le niveau de collaboration avec les utilisateurs extérieurs</span>
          </legend>
          <div className="fr-fieldset__content">
            {(
              [
                { value: 0, label: "Ouvert — collaboration avec tous types d'utilisateurs" },
                { value: 1, label: "Limité — pas de collaboration avec le secteur privé" },
                { value: 2, label: "Restreint — collaboration uniquement avec des comptes ProConnect" },
              ] as { value: NiveauPartageExterne; label: string }[]
            ).map(({ value, label }) => (
              <div key={value} className="fr-radio-group">
                <input
                  type="radio"
                  id={`partage-externe-${value}`}
                  name="partage-externe"
                  value={String(value)}
                  checked={org.partageExterne.niveauRestriction === value}
                  onChange={() => update("partageExterne", { niveauRestriction: value })}
                  style={{ opacity: 1, position: "static", width: "auto", height: "auto" }}
                />
                <label className="fr-label" htmlFor={`partage-externe-${value}`}>
                  {label}
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      </section>

      {/* Sécurité */}
      <section className={fr.cx("fr-mb-6w")}>
        <h2 className={fr.cx("fr-h4")}>Sécurité</h2>
        <div className={fr.cx("fr-mb-3w")}>
          <ToggleSwitch
            label="Double authentification (2FA)"
            helperText="Oblige tous les agents à activer la 2FA"
            checked={org.securite.twoFactorEnabled}
            onChange={(checked) =>
              update("securite", { ...org.securite, twoFactorEnabled: checked })
            }
            showCheckedHint
          />
        </div>
        <ToggleSwitch
          label="Chiffrement de bout en bout"
          helperText="Chiffre les messages et fichiers de l'organisation"
          checked={org.securite.encryptionEnabled}
          onChange={(checked) =>
            update("securite", { ...org.securite, encryptionEnabled: checked })
          }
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
