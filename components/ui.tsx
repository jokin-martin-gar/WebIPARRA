import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, intro, id, light }: { eyebrow?: string; title: string; intro?: string; id?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl" data-reveal>
      {eyebrow && <p className={`eyebrow ${light ? "!text-copper-soft" : ""}`}>{eyebrow}</p>}
      <h2 id={id} className={`h2 ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`lead ${light ? "!text-white/75" : ""}`}>{intro}</p>}
    </div>
  );
}

/** Icono de línea fino en azul marino dentro de un recuadro discreto. */
export function IconBox({ children, tone = "navy" }: { children: ReactNode; tone?: "navy" | "light" }) {
  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${tone === "navy" ? "border-line bg-navy-50 text-navy" : "border-white/15 bg-white/5 text-white"}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export const iconProps = { size: 20, strokeWidth: 1.5, "aria-hidden": true } as const;
