import type { AppId } from "@/data/types";

const APP_CONFIG: Record<
  AppId,
  { label: string; bg: string; color: string; letter: string }
> = {
  docs: { label: "Docs", bg: "#0063CB", color: "#fff", letter: "D" },
  fichiers: { label: "Fichiers", bg: "#16A34A", color: "#fff", letter: "F" },
  tchap: { label: "Tchap", bg: "#9333EA", color: "#fff", letter: "T" },
  grist: { label: "Grist", bg: "#EA580C", color: "#fff", letter: "G" },
  visio: { label: "Visio", bg: "#0891B2", color: "#fff", letter: "V" },
  calendrier: { label: "Calendrier", bg: "#BE185D", color: "#fff", letter: "C" },
};

export function AppBadge({ app }: { app: AppId }): React.ReactElement {
  const config = APP_CONFIG[app];
  return (
    <span
      title={config.label}
      aria-label={config.label}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 28,
        height: 28,
        borderRadius: 6,
        background: config.bg,
        color: config.color,
        fontWeight: 700,
        fontSize: 12,
      }}
    >
      {config.letter}
    </span>
  );
}
