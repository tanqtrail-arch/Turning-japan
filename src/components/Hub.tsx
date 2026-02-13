import type { Series } from "../types";
import { SERIES } from "../data/series";

interface Props {
  onPick: (s: Series) => void;
  done: string[];
}

export function Hub({ onPick, done }: Props) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(170deg,#0a0a1a,#111827 50%,#1a0a2e)",
        color: "white",
        padding: "40px 20px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 30% 40%,rgba(201,168,76,.06),transparent 50%),radial-gradient(circle at 70% 60%,rgba(59,130,246,.06),transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          textAlign: "center",
          zIndex: 1,
          maxWidth: "680px",
          width: "100%",
          animation: "fu .8s both",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            letterSpacing: "8px",
            color: "#c9a84c",
            marginBottom: "10px",
            fontWeight: 300,
          }}
        >
          TURNING JAPAN
        </div>
        <h1
          style={{
            fontFamily: "'Shippori Mincho',serif",
            fontSize: "clamp(32px,7vw,52px)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: "6px",
            background: "linear-gradient(135deg,#fff 30%,#e8d5a0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          7つの決断
        </h1>
        <p
          style={{
            fontSize: "14px",
            opacity: 0.5,
            marginBottom: "48px",
            fontFamily: "'Shippori Mincho',serif",
          }}
        >
          シリーズを選択してください
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {SERIES.map((s, i) => {
            const d = done.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => onPick(s)}
                style={{
                  background: `linear-gradient(135deg,${s.grad[0]}cc,${s.grad[1]}cc)`,
                  border: `1px solid ${s.accent}44`,
                  borderRadius: "20px",
                  padding: "28px",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all .3s",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  color: "white",
                  position: "relative",
                  overflow: "hidden",
                  animation: `fu .6s ${0.2 + i * 0.12}s both`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = s.accent;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = `0 12px 40px ${s.accent}22`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = s.accent + "44";
                  el.style.transform = "none";
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "16px",
                    background: s.accent + "22",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "32px",
                    flexShrink: 0,
                    border: `1px solid ${s.accent}33`,
                  }}
                >
                  {s.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "4px",
                    }}
                  >
                    <span style={{ fontSize: "11px", letterSpacing: "3px", color: s.accent }}>
                      SERIES {s.n}
                    </span>
                    <span style={{ fontSize: "11px", opacity: 0.4 }}>{s.period}</span>
                    {d && (
                      <span
                        style={{
                          fontSize: "10px",
                          padding: "2px 8px",
                          borderRadius: "10px",
                          background: s.accent + "33",
                          color: s.accent,
                          fontWeight: 600,
                        }}
                      >
                        CLEARED
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Shippori Mincho',serif",
                      fontSize: "20px",
                      fontWeight: 800,
                      marginBottom: "4px",
                    }}
                  >
                    {s.title}
                  </div>
                  <div style={{ fontSize: "12px", opacity: 0.5 }}>{s.sub}</div>
                </div>
                <div style={{ fontSize: "20px", opacity: 0.3 }}>→</div>
              </button>
            );
          })}
        </div>
        {done.length === 3 && (
          <div
            style={{
              marginTop: "32px",
              padding: "16px",
              borderRadius: "16px",
              background: "linear-gradient(90deg,transparent,rgba(201,168,76,.1),transparent)",
              border: "1px solid rgba(201,168,76,.2)",
            }}
          >
            <div style={{ fontSize: "14px", color: "#c9a84c", fontWeight: 600 }}>
              🏆 全シリーズクリア！歴史マスターの称号を獲得！
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
