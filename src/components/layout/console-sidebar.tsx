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
