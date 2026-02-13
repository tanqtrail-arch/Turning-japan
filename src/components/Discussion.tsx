import { useState } from "react";
import type { Series, DiscResult } from "../types";

interface EvalEntry {
  name: string;
  sp: number;
  mo: boolean;
  ps: boolean;
  pc: boolean;
  cm: string;
}

interface Props {
  s: Series;
  players: string[];
  onDone: (results: DiscResult[]) => void;
}

const calcScore = (e: EvalEntry) =>
  Math.min(100, e.sp * 20 + (e.mo ? 15 : 0) + (e.ps ? 15 : 0) + (e.pc ? 10 : 0));

export function Discussion({ s, players, onDone }: Props) {
  const [ev, setEv] = useState<EvalEntry[]>(
    players.map((name) => ({ name, sp: 1, mo: false, ps: false, pc: false, cm: "" })),
  );

  const upd = (i: number, field: keyof EvalEntry, val: EvalEntry[keyof EvalEntry]) =>
    setEv((prev) => {
      const n = [...prev];
      n[i] = { ...n[i], [field]: val };
      return n;
    });

  const handleDone = () => {
    onDone(ev.map((e) => ({ ...e, ds: calcScore(e) })));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(180deg,${s.bg.warm},${s.bg.paper})`,
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "32px", animation: "fu .5s both" }}>
          <div style={{ fontSize: "11px", letterSpacing: "5px", color: s.accent, marginBottom: "6px" }}>
            DISCUSSION EVALUATION
          </div>
          <h2
            style={{
              fontFamily: "'Shippori Mincho',serif",
              fontSize: "24px",
              fontWeight: 800,
              color: s.bg.deep,
            }}
          >
            討論参加度の評価
          </h2>
          <p style={{ fontSize: "13px", color: s.bg.storm, opacity: 0.5, marginTop: "6px" }}>
            ファシリテーターが各参加者を評価してください
          </p>
        </div>

        {ev.map((e, i) => (
          <div
            key={i}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "22px",
              marginBottom: "12px",
              boxShadow: "0 2px 16px rgba(0,0,0,.04)",
              border: "1px solid rgba(0,0,0,.06)",
              animation: `fu .5s ${0.1 + i * 0.08}s both`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: `linear-gradient(135deg,${s.bg.deep},${s.bg.storm})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                {i + 1}
              </div>
              <span style={{ fontWeight: 700, fontSize: "15px" }}>{e.name}</span>
            </div>

            {/* 発言回数 */}
            <div style={{ marginBottom: "12px" }}>
              <label style={{ fontSize: "12px", fontWeight: 500, display: "block", marginBottom: "6px" }}>
                📢 発言回数
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                {[
                  { v: 0, l: "0回" },
                  { v: 1, l: "1〜2回" },
                  { v: 2, l: "3〜5回" },
                  { v: 3, l: "6回+" },
                ].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => upd(i, "sp", o.v)}
                    style={{
                      flex: 1,
                      padding: "7px 4px",
                      borderRadius: "8px",
                      fontSize: "11px",
                      cursor: "pointer",
                      border:
                        e.sp === o.v
                          ? `2px solid ${s.accent}`
                          : "1px solid rgba(0,0,0,.1)",
                      background: e.sp === o.v ? s.accent + "18" : "white",
                      fontWeight: e.sp === o.v ? 700 : 400,
                    }}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            {/* 評価バッジ */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
              {([
                { f: "mo" as const, l: "🔄 他者言及" },
                { f: "ps" as const, l: "🔀 立場転換" },
                { f: "pc" as const, l: "🤝 合意提案" },
              ]).map((x) => (
                <button
                  key={x.f}
                  onClick={() => upd(i, x.f, !e[x.f])}
                  style={{
                    padding: "7px 12px",
                    borderRadius: "18px",
                    fontSize: "11px",
                    cursor: "pointer",
                    border: e[x.f]
                      ? "2px solid #2d6a4f"
                      : "1px solid rgba(0,0,0,.1)",
                    background: e[x.f] ? "rgba(45,106,79,.08)" : "white",
                    fontWeight: e[x.f] ? 600 : 400,
                    color: e[x.f] ? "#2d6a4f" : s.bg.storm,
                  }}
                >
                  {x.l}
                </button>
              ))}
            </div>

            {/* コメント */}
            <textarea
              placeholder="コメント（任意）"
              value={e.cm}
              onChange={(x) => upd(i, "cm", x.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: "10px",
                fontSize: "12px",
                resize: "vertical",
                minHeight: "44px",
                outline: "none",
                fontFamily: "'Noto Sans JP',sans-serif",
              }}
            />
            <div
              style={{
                marginTop: "8px",
                textAlign: "right",
                fontSize: "12px",
                color: s.bg.storm,
                opacity: 0.5,
              }}
            >
              討論スコア:{" "}
              <strong style={{ color: "#2d6a4f", fontSize: "15px" }}>{calcScore(e)}</strong>/100
            </div>
          </div>
        ))}

        <button
          onClick={handleDone}
          style={{
            width: "100%",
            padding: "16px",
            background: `linear-gradient(135deg,${s.accent},${s.accent}cc)`,
            border: "none",
            borderRadius: "14px",
            color: s.grad[0],
            fontWeight: 700,
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "8px",
          }}
        >
          結果を発表する 🏆
        </button>
      </div>
    </div>
  );
}
