import { useMemo } from "react";

interface Props {
  color: string;
}

export function Particles({ color }: Props) {
  const ps = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        i,
        l: Math.random() * 100,
        d: Math.random() * 3,
        t: 4 + Math.random() * 4,
        s: 4 + Math.random() * 8,
        c: ["\u2726", "\u2727", "\u25C6", "\u2756", "\u273F", "\u2606"][
          ~~(Math.random() * 6)
        ],
      })),
    [],
  );

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100 }}>
      {ps.map((p) => (
        <span
          key={p.i}
          style={{
            position: "absolute",
            left: p.l + "%",
            bottom: "-20px",
            fontSize: p.s + "px",
            color,
            animation: `fp ${p.t}s ${p.d}s ease-in-out infinite`,
            opacity: 0,
          }}
        >
          {p.c}
        </span>
      ))}
    </div>
  );
}
