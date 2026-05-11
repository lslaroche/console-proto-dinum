import { LasuiteHeader } from "@/components/layout/lasuite-header";
import { ConsoleSidebar } from "@/components/layout/console-sidebar";
import { fr } from "@codegouvfr/react-dsfr";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <LasuiteHeader />
      <div className="fr-container-fluid" style={{ display: "flex", minHeight: "calc(100vh - 80px)" }}>
        <ConsoleSidebar />
        <main
          id="content"
          role="main"
          style={{ flex: 1, minWidth: 0 }}
          className={fr.cx("fr-p-4w")}
        >
          {children}
        </main>
      </div>
    </>
  );
}
