/** Points of a regular polygon or star, joined every `step` corners. */
const star = (radius: number, corners: number, step: number, turn = 0) => {
  const point = (i: number) => {
    const angle = ((i * 360) / corners + turn) * (Math.PI / 180);
    return `${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
  };
  return `M${Array.from({ length: corners }, (_, i) => point(i * step)).join("L")}Z`;
};

/** Eight kites between the inner star and the outer ring. */
const petals = Array.from({ length: 8 }, (_, i) => {
  const at = (r: number, deg: number) => `${(r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
  const a = i * 45 + 22.5;
  return `M${at(107, a)}L${at(146, a - 11)}L${at(196, a)}L${at(146, a + 11)}Z`;
}).join("");

const paths = [star(196, 4, 1), star(196, 4, 1, 45), star(140, 8, 3), star(140, 8, 1), petals, star(58, 8, 3, 22.5)];

/** Eight-point star rosette. Draws itself when it enters, then turns slowly with the scroll. */
export function Khatam({ className = "" }: { className?: string }) {
  return (
    <svg data-khatam viewBox="-200 -200 400 400" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1} className={`pointer-events-none ${className}`}>
      <g>
        {paths.map((d) => (
          <path key={d} d={d} pathLength={1} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}

/** The small solid star that leads each section line. */
export function StarMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-10 -10 20 20" aria-hidden="true" fill="currentColor" className={className}>
      <rect x="-6.4" y="-6.4" width="12.8" height="12.8" />
      <rect x="-6.4" y="-6.4" width="12.8" height="12.8" transform="rotate(45)" />
    </svg>
  );
}
