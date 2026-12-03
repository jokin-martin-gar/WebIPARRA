import { Mail, Phone } from "lucide-react";
import { Compass } from "./Compass";

export type CtaButton = { href: string; label: string; kind: "mail" | "tel"; primary?: boolean };

/** Banda azul noche de llamada a la acción, con rejilla fina (y rosa de los vientos si `compass`). */
export function CtaBand({ text, buttons, note, compass }: { text: string; buttons: CtaButton[]; note?: string; compass?: boolean }) {
  const cols = buttons.length === 4 ? "max-w-5xl sm:grid-cols-2 lg:grid-cols-4" : "max-w-4xl sm:grid-cols-3";
  return (
    <div className="bg-grid-dark relative overflow-hidden bg-night py-12 text-white md:py-16">
      {compass && <Compass className="absolute -bottom-64 -left-40 h-[560px] w-[560px] text-white opacity-[0.06]" />}
      <div className="container relative text-center">
        <p className="mx-auto max-w-2xl text-xl font-semibold leading-snug md:text-2xl">{text}</p>
        <div className={`mx-auto mt-8 grid gap-3 ${cols}`}>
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
