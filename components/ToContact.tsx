"use client";

import type { MouseEvent, ReactNode } from "react";
import { ids } from "@/lib/text";

/**
 * Enlace a la sección de contacto: desplazamiento suave (salto directo con `prefers-reduced-motion`)
 * hasta el formulario y, al llegar, foco en el primer campo sin mover la página.
 * Sin JavaScript funciona como un enlace normal a #contacto.
 */
export function ToContact({ className, children }: { className?: string; children: ReactNode }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    const field = document.getElementById("cf-name") as HTMLInputElement | null;
    const target = field?.closest("form") ?? document.getElementById(ids.contact);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
    history.pushState(null, "", `#${ids.contact}`);
    const focus = () => field?.focus({ preventScroll: true });
    if (reduce) return focus();

    // Espera a que el desplazamiento termine (posición estable unos fotogramas o 1,5 s como máximo).
    let last = -1;
    let still = 0;
    const start = performance.now();
    const tick = () => {
      const y = window.scrollY;
      still = y === last ? still + 1 : 0;
      last = y;
      if (still >= 4 || performance.now() - start > 1500) focus();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return (
    <a href={`#${ids.contact}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
