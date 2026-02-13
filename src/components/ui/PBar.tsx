interface Props {
  label: string;
  val: number;
  icon: string;
  accent?: string;
  delay?: number;
}

export function PBar({ label, val, icon, accent = "#c9a84c", delay = 0 }: Props) {
  const v = Math.max(0, Math.min(100, val));
  const c = v > 70 ? "#2d6a4f" : v > 40 ? accent : "#8b2500";

  return (
    <div style={{ animation: `fu .5s ${delay}s both`, marginBottom: "10px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "13px",
          fontWeight: 500,
          marginBottom: "4px",
        }}
      >
        <span>
          {icon} {label}
        </span>
        <span style={{ fontWeight: 700, color: c }}>{v}</span>
      </div>
      <div
        style={{
          height: "8px",
          background: "rgba(0,0,0,.08)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: v + "%",
            background: c,
            borderRadius: "4px",
            transition: "width .8s cubic-bezier(.22,1,.36,1)",
          }}
        />
      </div>
    </div>
  );
}
