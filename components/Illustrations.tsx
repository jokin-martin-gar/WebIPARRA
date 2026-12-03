/**
 * Ilustraciones de línea de «Para quién»: trazo fino azul marino con un detalle en cobre.
 * Sin fotos ni personas. Todas comparten viewBox 0 0 200 110 y grosor de trazo.
 */
const NAVY = "#13294B";
const COPPER = "#D06A3A";
const base = { fill: "none", stroke: NAVY, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden="true" focusable="false">
      <line x1="14" y1="96" x2="186" y2="96" {...base} strokeOpacity="0.35" />
      {children}
    </svg>
  );
}

/** Taller o fábrica: nave con tejado en diente de sierra, chimenea y engranaje. */
function Workshop() {
  return (
    <Frame>
      <g {...base}>
        <path d="M34 96V52l24-14v14l24-14v14l24-14v58" />
        <path d="M116 96V30h12v66" />
        <path d="M122 24c-4-4 4-8 0-12" strokeOpacity="0.5" />
        <rect x="44" y="66" width="14" height="12" rx="1" />
        <rect x="66" y="66" width="14" height="12" rx="1" />
        <path d="M88 96V74h12v22" />
      </g>
      <g {...base} stroke={COPPER}>
        <circle cx="160" cy="70" r="10" />
        <circle cx="160" cy="70" r="3.5" />
        <path d="M160 54v5M160 81v5M144 70h5M171 70h5M148.7 58.7l3.5 3.5M167.8 77.8l3.5 3.5M148.7 81.3l3.5-3.5M167.8 62.2l3.5-3.5" />
      </g>
    </Frame>
  );
}

/** Clínica dental o centro de salud: muela, cruz y calendario con un día marcado. */
function Clinic() {
  return (
    <Frame>
      <g {...base}>
        <path d="M58 32c-12 0-19 10-16 24 2 10 4 24 9 32 3 5 7 1 8-6l2-12c1-4 6-4 7 0l2 12c1 7 5 11 8 6 5-8 7-22 9-32 3-14-4-24-16-24-5 0-8 3-12 3s-6-3-11-3z" />
        <path d="M128 36h44a4 4 0 0 1 4 4v52a4 4 0 0 1-4 4h-44a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4z" />
        <path d="M124 50h52M136 30v10M164 30v10" />
        <path d="M134 62h6M147 62h6M160 62h6M134 74h6M160 74h6M134 86h6M147 86h6" strokeOpacity="0.6" />
        <path d="M104 22v12M98 28h12" />
      </g>
      <g {...base} stroke={COPPER}>
        <rect x="145" y="70" width="10" height="9" rx="1.5" />
        <path d="M147.5 74.5l2 2 3.5-4" />
      </g>
    </Frame>
  );
}

/** Restaurante u hotel: campana de servicio sobre la bandeja y llave de habitación. */
function Hospitality() {
  return (
    <Frame>
      <g {...base}>
        <path d="M36 82a40 40 0 0 1 80 0" />
        <path d="M28 86h96" />
        <circle cx="76" cy="38" r="4" />
        <path d="M54 60a26 26 0 0 1 12-12" strokeOpacity="0.5" />
        <path d="M150 34h22a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-22a4 4 0 0 1-4-4V38a4 4 0 0 1 4-4z" />
        <circle cx="161" cy="42" r="3" />
      </g>
      <g {...base} stroke={COPPER}>
        <circle cx="161" cy="74" r="7" />
        <path d="M161 81v12M161 87h5M161 92h4" />
        <path d="M161 62v5" />
      </g>
    </Frame>
  );
}

/** Asociación, colegio o centro de ocio: edificio con frontón, bandera y balón. */
function School() {
  return (
    <Frame>
      <g {...base}>
        <path d="M40 54l50-24 50 24" />
        <path d="M48 54v42M132 54v42M44 54h92" />
        <path d="M82 96V76a8 8 0 0 1 16 0v20" />
        <rect x="56" y="64" width="14" height="12" rx="1" />
        <rect x="110" y="64" width="14" height="12" rx="1" />
        <path d="M90 30V10" />
        <circle cx="166" cy="86" r="10" />
        <path d="M156 86h20M166 76c-4 6-4 14 0 20M166 76c4 6 4 14 0 20" strokeOpacity="0.6" />
      </g>
      <path d="M90 11h16l-4 5 4 5H90z" fill={COPPER} fillOpacity="0.15" stroke={COPPER} strokeWidth="1.5" strokeLinejoin="round" />
    </Frame>
  );
}

export const illustrations: Record<string, () => React.ReactElement> = {
  taller: Workshop,
  clinica: Clinic,
  hosteleria: Hospitality,
  asociacion: School,
};
