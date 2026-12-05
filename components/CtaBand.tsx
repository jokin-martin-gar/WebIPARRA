import { ArrowDown } from "lucide-react";
import { Compass } from "./Compass";
import { ToContact } from "./ToContact";

/**
 * Banda azul noche de llamada a la acción, con rejilla fina (y rosa de los vientos si `compass`).
 * Un único botón que lleva al formulario de contacto.
 */
export function CtaBand({ text, button, compass }: { text: string; button: string; compass?: boolean }) {
  return (
    <div className="bg-grid-dark relative overflow-hidden bg-night py-12 text-white md:py-16">
      {compass && <Compass className="absolute -bottom-64 -left-40 h-[560px] w-[560px] text-white opacity-[0.06]" />}
      <div className="container relative text-center">
        <p className="mx-auto max-w-2xl text-xl font-semibold leading-snug md:text-2xl">{text}</p>
        <ToContact className="btn mt-8 min-h-[56px] bg-white px-7 text-base text-navy hover:bg-navy-50">
          {button}
          <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
        </ToContact>
      </div>
    </div>
  );
}
