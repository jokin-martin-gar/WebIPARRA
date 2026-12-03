import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";

export type CtaButton = { href: string; label: string; kind: "mail" | "tel"; primary?: boolean };

/** Banda oscura de llamada a la acción: frase y botones de correo y teléfono. */
export function CtaBand({ text, buttons, note, children }: { text: string; buttons: CtaButton[]; note?: string; children?: ReactNode }) {
  const cols = buttons.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  return (
    <div className="relative overflow-hidden bg-night py-12 text-white md:py-16">
      {children}
      <div className="container relative text-center">
        <p className="mx-auto max-w-2xl text-xl font-semibold leading-snug md:text-2xl">{text}</p>
        <div className={`mx-auto mt-8 grid max-w-4xl gap-3 ${cols}`}>
          {buttons.map((b) => {
            const Icon = b.kind === "mail" ? Mail : Phone;
            return (
              <a
                key={b.href}
                href={b.href}
                className={`btn min-h-[56px] text-base text-white ${b.primary ? "bg-copper hover:bg-copper-dark" : "border border-white/30 hover:bg-white/10"}`}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                {b.label}
              </a>
            );
          })}
        </div>
        {note && <p className="mt-6 text-sm text-white/75">{note}</p>}
      </div>
    </div>
  );
}
