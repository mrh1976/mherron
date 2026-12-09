import { K } from "./palette";

/* Isometric cube lattice with a few hexagon nodes. Drawn as inline SVG so it stays sharp at any size
   and can be reused on light, dark and behind the hero. Geometry is computed once at module load. */

const S = 60; // cube edge
const W = S * 0.866; // half width of one cube
const H = S / 2;

type Pt = [number, number];

function chain(start: Pt, steps: string): Pt[] {
  const out: Pt[] = [start];
  let [x, y] = start;
  for (const c of steps) {
    // U = up and right, D = down and right, V = straight down
    if (c === "U") { x += W; y -= H; }
    else if (c === "D") { x += W; y += H; }
    else if (c === "V") { y += S; }
    out.push([x, y]);
  }
  return out;
}

const chainTop = chain([150, 360], "UUDUDDUUUDDDUUDUD");
const chainBottom = chain([130, 690], "DUUDUDDUUUDDDUDUU");
const cells: Pt[] = [...chainTop, ...chainBottom];

const hexPath = ([cx, cy]: Pt) =>
  `M${cx},${cy - S}L${cx + W},${cy - H}L${cx + W},${cy + H}L${cx},${cy + S}L${cx - W},${cy + H}L${cx - W},${cy - H}Z`;
const yPath = ([cx, cy]: Pt) => `M${cx - W},${cy - H}L${cx},${cy}L${cx + W},${cy - H}M${cx},${cy}L${cx},${cy + S}`;

const hexPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = ((-90 + 60 * k) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// Large lattice fragment on the right edge, like the reference
const lattice: string[] = [];
for (let c = -1600; c < 2600; c += S * 2) {
  lattice.push(`M1120,${c + 1120 * 0.5774}L1600,${c + 1600 * 0.5774}`); // down to the right
}
for (let c = 0; c < 4200; c += S * 2) {
  lattice.push(`M1120,${c - 1120 * 0.5774}L1600,${c - 1600 * 0.5774}`); // up to the right
}
const verticals = [1190, 1294, 1398, 1502].map((x) => `M${x},0L${x},900`);

// [cell index, radius]
const nodes: [number, number][] = [
  [0, 14], [3, 8], [6, 10], [9, 6], [12, 12], [15, 8], [18, 7],
  [19, 9], [22, 15], [25, 7], [28, 11], [31, 8], [33, 6],
];

export function HexPattern({
  variant,
  bg = false,
  animate = false,
  className = "",
}: {
  variant: "light" | "dark";
  bg?: boolean;
  animate?: boolean;
  className?: string;
}) {
  const dark = variant === "dark";
  const line = dark ? K.white : K.altBlue;
  const thin = dark ? 0.42 : 0.5;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Kadena hexagon line pattern, ${variant} version`} className={className}>
      {bg && <rect width="1600" height="900" fill={dark ? K.dark : K.gray} />}
      <defs>
        <clipPath id={`hx-clip-${variant}`}>
          <rect x="1120" y="0" width="480" height="900" />
        </clipPath>
      </defs>
      <g fill="none" stroke={line} strokeLinejoin="round">
        <g strokeWidth="1.2" strokeOpacity={thin}>
          {cells.map((p, i) => (
            <path key={i} d={hexPath(p) + yPath(p)} />
          ))}
        </g>
        <g strokeWidth="2.6" strokeOpacity={dark ? 0.9 : 0.8}>
          {cells.map((p, i) => (i % 4 === 1 ? <path key={i} d={`M${p[0] - W},${p[1] - H}L${p[0]},${p[1] - S}L${p[0] + W},${p[1] - H}`} /> : null))}
        </g>
        <g clipPath={`url(#hx-clip-${variant})`} strokeWidth="1.2" strokeOpacity={thin}>
          {lattice.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {verticals.map((d, i) => (
            <path key={`v${i}`} d={d} />
          ))}
        </g>
      </g>
      <g fill={K.green}>
        {nodes.map(([idx, r], k) => {
          const p = cells[idx];
          if (!p) return null;
          return (
            <polygon
              key={k}
              points={hexPoints(p[0], p[1], r)}
              className={animate ? "animate-pulse motion-reduce:animate-none" : undefined}
              style={animate ? { animationDuration: "3.2s", animationDelay: `${(k % 5) * 0.55}s` } : undefined}
            />
          );
        })}
      </g>
    </svg>
  );
}
