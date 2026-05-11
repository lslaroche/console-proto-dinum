import { Badge } from "@codegouvfr/react-dsfr/Badge";
import type { UsagerStatut } from "@/data/types";

const STATUS_CONFIG: Record<
  UsagerStatut,
  { label: string; severity: "success" | "warning" | "error" | "info" }
> = {
  ACTIVE: { label: "Actif", severity: "success" },
  INVITE: { label: "Invité", severity: "warning" },
  DESACTIVE: { label: "Désactivé", severity: "error" },
};

export function StatusBadge({ statut }: { statut: UsagerStatut }): React.ReactElement {
  const config = STATUS_CONFIG[statut];
  return (
    <Badge severity={config.severity} small>
      {config.label}
    </Badge>
  );
}
