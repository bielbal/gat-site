import { createContext, useContext } from "react";
import type { ReactNode } from "react";

/** Versão atual do gat (buscada no servidor; ver github.server.ts). */
const VersionContext = createContext<string>("0.1.1");

export function VersionProvider({
  version,
  children,
}: {
  version: string;
  children: ReactNode;
}) {
  return <VersionContext.Provider value={version}>{children}</VersionContext.Provider>;
}

export const useGatVersion = () => useContext(VersionContext);
