import type { ReactNode } from "react";

export function Terminal({
  title,
  ariaLabel,
  children,
}: {
  title: string;
  ariaLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="terminal" role="img" aria-label={ariaLabel}>
      <div className="terminal-barra" aria-hidden="true">
        <span className="bolinha vermelha" />
        <span className="bolinha amarela" />
        <span className="bolinha verde" />
        <span className="terminal-titulo">{title}</span>
        <span className="terminal-selo">Ink</span>
      </div>
      <pre className="terminal-corpo" aria-hidden="true">
        {children}
      </pre>
    </div>
  );
}

export const P = () => <span className="prompt">$ </span>;
export const Ok = () => <span className="ok">✓ </span>;
export const Str = ({ children }: { children: ReactNode }) => (
  <span className="texto">{children}</span>
);
export const Hi = ({ children }: { children: ReactNode }) => (
  <span className="destaque">{children}</span>
);
