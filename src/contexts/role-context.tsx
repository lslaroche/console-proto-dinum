"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Role, Usager } from "@/data/types";
import { mockUsagers } from "@/data/mock-usagers";

interface RoleContextValue {
  currentUser: Usager;
  role: Role;
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }): React.ReactElement {
  const [role, setRole] = useState<Role>("SUPER_ADMIN");
  const currentUser = mockUsagers[0] as Usager; // Sarah Najar — SUPER_ADMIN

  return (
    <RoleContext.Provider value={{ currentUser, role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}
