"use client";
import { useState, useMemo } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Select } from "@codegouvfr/react-dsfr/Select";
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
    const names = groupeIds
      .map((id) => mockGroupes.find((g) => g.id === id)?.nom ?? id)
      .slice(0, 2)
      .join(", ");
    return groupeIds.length > 2 ? `${names} +${groupeIds.length - 2}` : names;
  }

  return (
    <div>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        className={fr.cx("fr-mb-4w")}
      >
        <div>
          <h1>Usagers</h1>
          <p className={fr.cx("fr-text--lead")}>
            {mockUsagers.length} agents dans l&apos;organisation
          </p>
        </div>
        <Button iconId="fr-icon-user-add-line" iconPosition="left">
          Inviter des agents
        </Button>
      </div>

      {/* Filtres */}
      <div
        style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}
        className={fr.cx("fr-mb-3w")}
      >
        <div style={{ flex: "1 1 280px" }}>
          <label htmlFor="search-usager" className={fr.cx("fr-label")}>
            Rechercher un agent
          </label>
          <input
            id="search-usager"
            className="fr-input"
            type="search"
            placeholder="Nom, prénom ou email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div style={{ width: 200 }}>
          <Select
            label="Statut"
            nativeSelectProps={{
              value: filterStatut,
              onChange: (e) => {
                setFilterStatut(e.target.value as UsagerStatut | "");
                setPage(1);
              },
            }}
          >
            <option value="">Tous les statuts</option>
            <option value="ACTIVE">Actif</option>
            <option value="INVITE">Invité</option>
            <option value="DESACTIVE">Désactivé</option>
          </Select>
        </div>
        <div style={{ paddingBottom: 4 }}>
          <div className="fr-checkbox-group fr-checkbox-group--sm">
            <input
              type="checkbox"
              id="filter-externe"
              checked={filterExterne}
              onChange={(e) => {
                setFilterExterne(e.target.checked);
                setPage(1);
              }}
            />
            <label className="fr-label" htmlFor="filter-externe">
              Externes uniquement
            </label>
          </div>
        </div>
      </div>

      <p className={fr.cx("fr-text--sm", "fr-mb-2w")}>
        {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Tableau */}
      <div className="fr-table" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%" }}>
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
                <tr key={usager.id}>
                  <td>
                    <button
                      className="fr-link fr-text--sm"
                      onClick={() => setSelectedUsager(usager)}
                    >
                      {usager.prenom} {usager.nom}
                    </button>
                  </td>
                  <td>
                    <StatusBadge statut={usager.statut} />
                  </td>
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
              onClick: (e: React.MouseEvent) => {
                e.preventDefault();
                setPage(pageNum);
              },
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
