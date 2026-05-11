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
                  {currentUser.prenom[0]}. {currentUser.nom} — {role === "SUPER_ADMIN" ? "Super Admin" : "Agent"}
                </p>
              </div>
            </div>
            <div className="fr-header__tools">
              <div className="fr-header__menu-links" aria-hidden="true"></div>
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
