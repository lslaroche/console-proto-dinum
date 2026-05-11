import type { Metadata } from "next";
import { DsfrProvider, StartDsfrOnHydration } from "@/lib/dsfr/DsfrProvider";
import { getHtmlAttributes } from "@/lib/dsfr/getHtmlAttributes";
import { RoleProvider } from "@/contexts/role-context";

export const metadata: Metadata = {
  title: "Console LaSuite",
  description: "Administration de la suite collaborative",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  const lang = "fr";
  return (
    <html {...getHtmlAttributes({ lang })}>
      <head>
        <link rel="stylesheet" href="/dsfr/dsfr.min.css" />
        <link rel="stylesheet" href="/dsfr/utility/icons/icons.min.css" />
      </head>
      <body>
        <DsfrProvider lang={lang}>
          <a className="fr-skiplinks" href="#content">
            Aller au contenu
          </a>
          <RoleProvider>
            {children}
          </RoleProvider>
          <StartDsfrOnHydration />
        </DsfrProvider>
      </body>
    </html>
  );
}
