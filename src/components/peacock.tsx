import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * A peacock's tail, drawn in SVG: two rows of feathers, each a fine shaft, a soft vane and an
 * "eye" in gold, red and near-black, the brand colours. Feathers fold to the base and fan open
 * one after another (`.fan` gets `.is-visible` from the Motion observer, or opens on load with `auto`).
 */
export function PeacockFan({ className = "", count = 23, auto = false, id = "fan" }: { className?: string; count?: number; auto?: boolean; id?: string }) {
  const spread = 168; // degrees across the tail
  const rows = [
    { n: count, len: 430, eye: 1, offset: 0, cls: "back" },
    { n: count - 4, len: 330, eye: 0.82, offset: 0.5, cls: "front" },
  ];
  return (
    <svg viewBox="-520 -500 1040 520" className={`fan ${auto ? "fan-auto" : ""} ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-shaft`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f6c27a" stopOpacity="0.15" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${id}-vane`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#c2161e" stopOpacity="0" />
          <stop offset="0.55" stopColor="#c2161e" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f0a65a" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id={`${id}-eye`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#ffe3ad" />
          <stop offset="0.55" stopColor="#f0a65a" />
          <stop offset="1" stopColor="#8a3a14" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb36b" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ff3b20" stopOpacity="0" />
        </radialGradient>
      </defs>

      {rows.map((row) =>
        Array.from({ length: row.n }).map((_, i) => {
          const t = row.n === 1 ? 0.5 : (i + row.offset) / (row.n - 1 + row.offset * 2);
          const angle = -spread / 2 + t * spread;
          // longer toward the centre, like a real train
          const L = row.len * (0.86 + 0.14 * Math.cos(((angle * Math.PI) / 180) * 0.9));
          const e = row.eye;
          const order = Math.abs(i - (row.n - 1) / 2); // open from the centre outward
          return (
            <g
              key={`${row.cls}-${i}`}
              className={`feather feather-${row.cls}`}
              style={{ "--a": `${angle.toFixed(2)}deg`, "--d": `${(order * 45 + (row.cls === "front" ? 160 : 0)).toFixed(0)}ms` } as CSSProperties}
            >
              <path d={`M0 0 L0 ${-L}`} stroke={`url(#${id}-shaft)`} strokeWidth="1.6" fill="none" />
              <path
                d={`M0 ${-L * 0.18} C ${-30 * e} ${-L * 0.5}, ${-34 * e} ${-L * 0.82}, 0 ${-L - 26 * e} C ${34 * e} ${-L * 0.82}, ${30 * e} ${-L * 0.5}, 0 ${-L * 0.18} Z`}
                fill={`url(#${id}-vane)`}
              />
              <g transform={`translate(0 ${-L + 22 * e})`}>
                <ellipse className="eye-glow" rx={46 * e} ry={58 * e} fill={`url(#${id}-glow)`} />
                <ellipse rx={24 * e} ry={34 * e} fill={`url(#${id}-eye)`} />
                <ellipse cy={3 * e} rx={15 * e} ry={22 * e} fill="#b3121a" />
                <ellipse cy={6 * e} rx={8 * e} ry={12 * e} fill="#1c0303" stroke="#ffd59a" strokeWidth={1.2 * e} />
              </g>
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** The logo with a gold light that sweeps across its own shape (the logo image is the mask). */
export function ShiningLogo({ className = "", priority = false, sizes = "320px", alt = "مسك العدلي" }: { className?: string; priority?: boolean; sizes?: string; alt?: string }) {
  return (
    <span className={`logo-shine relative inline-block ${className}`}>
      <Image src="/brand/logo.webp" alt={alt} width={491} height={439} priority={priority} sizes={sizes} className="h-full w-auto" />
    </span>
  );
}
