import { LOGO_TEXT_BASELINE, LOGO_TEXT_PATH, LOGO_TEXT_X, LOGO_WIDTH } from "./logo-paths";

/** Isotipo: aguja de brújula (norte cobre, sur blanco) sobre placa azul marino. No modificar. */
export function Isotype({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="9" fill="#13294B" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="8.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" />
      <path d="M20 6.5 L25.2 20 H14.8 Z" fill="#D06A3A" />
      <path d="M14.8 20 H25.2 L20 33.5 Z" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="20" cy="20" r="2.1" fill="#13294B" />
      <circle cx="20" cy="20" r="1" fill="#FFFFFF" />
    </svg>
  );
}

/** Logotipo horizontal: isotipo + "Iparra Laboral" en IBM Plex Sans SemiBold convertido a trazos. */
export function Logo({ variant = "color", className }: { variant?: "color" | "white"; className?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO_WIDTH} 40`} className={className} role="img" aria-label="Iparra Laboral" focusable="false">
      <rect width="40" height="40" rx="9" fill="#13294B" />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="8.5"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={variant === "white" ? 0.35 : 0.08}
      />
      <path d="M20 6.5 L25.2 20 H14.8 Z" fill="#D06A3A" />
      <path d="M14.8 20 H25.2 L20 33.5 Z" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="20" cy="20" r="2.1" fill="#13294B" />
      <circle cx="20" cy="20" r="1" fill="#FFFFFF" />
      <path
        transform={`translate(${LOGO_TEXT_X} ${LOGO_TEXT_BASELINE})`}
        fill={variant === "white" ? "#FFFFFF" : "#13294B"}
        d={LOGO_TEXT_PATH}
      />
    </svg>
  );
}
