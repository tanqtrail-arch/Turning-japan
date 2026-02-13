import { useState } from "react";
import type { Series, Scenario, ParamValues, Choice } from "../types";
import { PARAM_LABELS, PARAM_ICONS } from "../data/constants";
import { Params } from "./ui/Params";

interface Props {
  s: Series;
  sc: Scenario;
  p: ParamValues;
  onChoice: (c: Choice) => void;
}

export function Decision({ s, sc, p, onChoice }: Props) {
  const [fb, setFb] = useState<Choice | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg,${s.bg.warm},${s.bg.paper})`, padding: "20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* ヘッダー */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            animation: "sd .5s both",
          }}
        >
          <span style={{ fontSize: "11px", letterSpacing: "4px", color: s.accent, fontWeight: 500 }}>
            TURN {sc.t} / 7
          </span>
          <span
            style={{
              fontSize: "12px",
              color: s.bg.storm,
              opacity: 0.5,
              fontFamily: "'Shippori Mincho',serif",
            }}
          >
            {s.title}
          </span>
        </div>

        {/* プログレスバー */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "24px" }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: "4px",
                borderRadius: "2px",
                background: i < sc.t ? s.accent : "rgba(0,0,0,.08)",
              }}
            />
          ))}
        </div>

        {/* パラメータ */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "20px",
            boxShadow: "0 2px 20px rgba(0,0,0,.04)",
            border: "1px solid rgba(0,0,0,.06)",
            animation: "fu .5s .1s both",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "3px",
              color: s.bg.storm,
              marginBottom: "12px",
              fontWeight: 500,
              opacity: 0.5,
            }}
          >
            国家パラメータ
          </div>
          <Params p={p} accent={s.accent} />
        </div>

        {/* シナリオカード */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 30px rgba(0,0,0,.06)",
            border: "1px solid rgba(0,0,0,.06)",
            marginBottom: "20px",
            animation: "fu .5s .2s both",
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg,${s.bg.deep},${s.bg.storm})`,
              padding: "24px",
              color: "white",
            }}
          >
            <div style={{ fontSize: "40px", marginBottom: "8px" }}>{sc.img}</div>
            <div style={{ fontSize: "12px", letterSpacing: "4px", color: s.accentLt, marginBottom: "4px" }}>
              {sc.era}
            </div>
            <h2
              style={{
                fontFamily: "'Shippori Mincho',serif",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              {sc.title}
            </h2>
          </div>
          <div style={{ padding: "20px 24px" }}>
            <p style={{ fontSize: "14px", lineHeight: 1.9, color: s.bg.storm, fontWeight: 300 }}>
              {sc.desc}
            </p>
          </div>
        </div>

        {/* 選択肢 */}
        {!fb && (
          <div style={{ animation: "fu .5s .3s both" }}>
            <div
              style={{
                fontSize: "12px",
                letterSpacing: "3px",
                color: s.bg.storm,
                marginBottom: "12px",
                fontWeight: 500,
                opacity: 0.5,
                textAlign: "center",
              }}
            >
              あなたの決断は？
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {sc.ch.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setFb(c)}
                  style={{
                    background: "white",
                    border: "1px solid rgba(0,0,0,.08)",
                    borderRadius: "14px",
                    padding: "16px 20px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all .25s",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    animation: `fu .4s ${0.4 + i * 0.06}s both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = s.accent;
                    e.currentTarget.style.transform = "translateX(6px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(0,0,0,.08)";
                    e.currentTarget.style.transform = "none";
                  }}
                >
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: s.bg.mist,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "13px",
                      color: s.bg.storm,
                      flexShrink: 0,
                    }}
                  >
                    {c.id.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "14px", fontWeight: 500, lineHeight: 1.5 }}>{c.l}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* フィードバック */}
        {fb && (
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "28px",
              boxShadow: "0 4px 30px rgba(0,0,0,.08)",
              border: `2px solid ${s.accent}`,
              animation: "si .4s both",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                letterSpacing: "3px",
                color: s.accent,
                marginBottom: "12px",
                fontWeight: 500,
              }}
            >
              決断の結果
            </div>
            <p style={{ fontSize: "14px", lineHeight: 1.8, marginBottom: "20px", color: s.bg.storm }}>
              {fb.fb}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                justifyContent: "center",
                marginBottom: "24px",
              }}
            >
              {Object.entries(fb.e).map(([k, v]) => (
                <span
                  key={k}
                  style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    background:
                      v > 0
                        ? "rgba(45,106,79,.08)"
                        : v < 0
                          ? "rgba(139,37,0,.08)"
                          : "rgba(0,0,0,.04)",
                    color: v > 0 ? "#2d6a4f" : v < 0 ? "#8b2500" : s.bg.storm,
                  }}
                >
                  {PARAM_ICONS[k as keyof typeof PARAM_ICONS]}{" "}
                  {PARAM_LABELS[k as keyof typeof PARAM_LABELS]} {v > 0 ? "+" + v : v}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                onChoice(fb);
                setFb(null);
              }}
              style={{
                padding: "14px 40px",
                background: `linear-gradient(135deg,${s.bg.deep},${s.bg.storm})`,
                border: "none",
                borderRadius: "12px",
                color: "white",
                fontWeight: 600,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {sc.t < 7 ? "次のターンへ →" : "最終結果を見る →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
