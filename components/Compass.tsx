/**
 * Rosa de los vientos en línea fina: motivo de marca («Iparra» = el norte).
 * Se usa muy grande y muy tenue (5-6 %), recortada en una esquina. Toma el color de `currentColor`.
 */
export function Compass({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  const point = (deg: number, len: number, w: number) => {
    const r = (a: number) => (a * Math.PI) / 180;
    const tip = [200 + len * Math.sin(r(deg)), 200 - len * Math.cos(r(deg))];
    const l = [200 + w * Math.sin(r(deg - 90)), 200 - w * Math.cos(r(deg - 90))];
    const rr = [200 + w * Math.sin(r(deg + 90)), 200 - w * Math.cos(r(deg + 90))];
    return `M${l[0].toFixed(1)} ${l[1].toFixed(1)}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}L${rr[0].toFixed(1)} ${rr[1].toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 400 400" className={`pointer-events-none select-none ${className}`} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="184" />
        <circle cx="200" cy="200" r="120" />
        <circle cx="200" cy="200" r="60" />
        {ticks.map((d) => (
          <line
            key={d}
            x1="200"
            y1={d % 45 === 0 ? 4 : d % 15 === 0 ? 8 : 12}
            x2="200"
            y2="16"
            transform={`rotate(${d} 200 200)`}
          />
        ))}
        {[0, 90, 180, 270].map((d) => (
          <path key={`m${d}`} d={point(d, 180, 18)} />
        ))}
        {[45, 135, 225, 315].map((d) => (
          <path key={`s${d}`} d={point(d, 120, 12)} />
        ))}
        {[0, 90, 180, 270].map((d) => (
          <line key={`a${d}`} x1="200" y1="200" x2="200" y2="20" transform={`rotate(${d} 200 200)`} />
        ))}
      </g>
      {/* Norte: punta rellena muy suave */}
      <path d={`${point(0, 180, 18)}Z`} fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}
