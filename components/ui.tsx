import type { ReactNode } from "react";

/** Cabecera de sección: antetítulo numerado en cobre («01 · CÓMO FUNCIONA»), título y entradilla. */
export function SectionHead({
  eyebrow,
  n,
  title,
  intro,
  id,
  light,
}: {
  eyebrow?: string;
  /** Número de la sección (lib/text.ts → sectionNo). */
  n?: string;
  title: string;
  intro?: string;
  id?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl" data-reveal>
      {eyebrow && (
        <p className={`eyebrow flex items-center gap-2 ${light ? "!text-copper-soft" : ""}`}>
          {n && (
            <>
              <span>{n}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 id={id} className={`h2 ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`lead ${light ? "!text-white/75" : ""}`}>{intro}</p>}
    </div>
  );
}

/** Icono de línea fino dentro de un círculo con fondo tenue. */
export function IconBox({ children, tone = "navy" }: { children: ReactNode; tone?: "navy" | "light" }) {
  return (
    <span
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone === "navy" ? "bg-navy-50 text-navy ring-1 ring-navy/5" : "bg-white/10 text-white"}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export const iconProps = { size: 20, strokeWidth: 1.5, "aria-hidden": true } as const;
