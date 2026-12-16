import type { ReactNode } from "react";
import { Paw } from "./Cat";

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div className="secao-cabeca">
      <p className="etiqueta">
        <Paw className="etiqueta-pata" />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {intro ? <p className="secao-intro">{intro}</p> : null}
    </div>
  );
}

/** Trecho do título com marca-texto neo-brutalista. */
export function Mark({ children, tone = "lime" }: { children: ReactNode; tone?: string }) {
  return <span className={`marca-texto marca-${tone}`}>{children}</span>;
}
