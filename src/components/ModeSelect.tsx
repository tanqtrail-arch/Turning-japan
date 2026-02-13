import { useState } from "react";
import type { Series, GameConfig } from "../types";

interface Props {
  s: Series;
  onGo: (cfg: GameConfig) => void;
  onBack: () => void;
}

export function ModeSelect({ s, onGo, onBack }: Props) {
  const [mode, setMode] = useState<"solo" | "facilitation" | null>(null);
  const [playerCount, setPlayerCount] = useState(4);
  const [playerNames, setPlayerNames] = useState(["", "", "", "", "", ""]);
  const [soloName, setSoloName] = useState("");

  const handlePlayerCount = (c: number) => {
    setPlayerCount(c);
    setPlayerNames((p) => {
      const n = [...p];
      while (n.length < c) n.push("");
      return n.slice(0, 6);
    });
  };

  const go = () => {
    if (mode === "solo") {
      onGo({ mode: "solo", players: [soloName || "プレイヤー"] });
    } else {
      onGo({
        mode: "facilitation",
        players: playerNames.slice(0, playerCount).map((n, i) => n || `参加者${i + 1}`),
      });
    }
  };

  const inp: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,.08)",
    border: "1px solid rgba(255,255,255,.2)",
    borderRadius: "10px",
    color: "white",
    fontSize: "14px",
    outline: "none",
    fontFamily: "'Noto Sans JP',sans-serif",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(170deg,${s.grad[0]},${s.grad[1]})`,
        color: "white",
        padding: "40px 20px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "520px", width: "100%", animation: "fu .6s both" }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: s.accent,
            cursor: "pointer",
            fontSize: "13px",
            marginBottom: "24px",
            opacity: 0.7,
          }}
        >
          ← シリーズ選択に戻る
        </button>
        <div style={{ fontSize: "48px", marginBottom: "12px" }}>{s.icon}</div>
        <div style={{ fontSize: "11px", letterSpacing: "5px", color: s.accent, marginBottom: "6px" }}>
          SERIES {s.n}
        </div>
        <h1
          style={{
            fontFamily: "'Shippori Mincho',serif",
            fontSize: "clamp(28px,6vw,42px)",
            fontWeight: 800,
            marginBottom: "36px",
          }}
        >
          {s.title}
        </h1>

        {/* モード未選択 */}
        {!mode && (
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            {([
              { id: "solo" as const, ic: "🧭", t: "個人プレイ", d: "1人で7つの決断に挑む" },
              { id: "facilitation" as const, ic: "🤝", t: "ファシリテーション", d: "チームで討論しながら決断" },
            ]).map((x) => (
              <button
                key={x.id}
                onClick={() => setMode(x.id)}
                style={{
                  background: "rgba(255,255,255,.05)",
                  border: "1px solid rgba(255,255,255,.15)",
                  borderRadius: "16px",
                  padding: "28px 24px",
                  color: "white",
                  cursor: "pointer",
                  width: "200px",
                  textAlign: "center",
                  transition: "all .3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = s.accent;
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.15)";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "10px" }}>{x.ic}</div>
                <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>{x.t}</div>
                <div style={{ fontSize: "11px", opacity: 0.5 }}>{x.d}</div>
              </button>
            ))}
          </div>
        )}

        {/* ソロモード */}
        {mode === "solo" && (
          <div style={{ animation: "fu .4s both", maxWidth: "360px", margin: "0 auto" }}>
            <button
              onClick={() => setMode(null)}
              style={{
                background: "none",
                border: "none",
                color: s.accent,
                cursor: "pointer",
                fontSize: "12px",
                marginBottom: "16px",
                opacity: 0.6,
              }}
            >
              ← モード選択
            </button>
            <div
              style={{
                background: "rgba(255,255,255,.05)",
                borderRadius: "16px",
                padding: "28px",
                border: "1px solid rgba(255,255,255,.1)",
              }}
            >
              <h3 style={{ marginBottom: "16px", fontWeight: 600 }}>🧭 個人プレイ</h3>
              <input
                type="text"
                placeholder="名前を入力（任意）"
                value={soloName}
                onChange={(e) => setSoloName(e.target.value)}
                style={{ ...inp, marginBottom: "20px" }}
              />
              <button
                onClick={go}
                style={{
                  width: "100%",
                  padding: "14px",
                  background: `linear-gradient(135deg,${s.accent},${s.accent}cc)`,
                  border: "none",
                  borderRadius: "10px",
                  color: s.grad[0],
                  fontWeight: 700,
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                ゲーム開始
              </button>
            </div>
          </div>
        )}

        {/* ファシリテーションモード */}
        {mode === "facilitation" && (
          <div style={{ animation: "fu .4s both", maxWidth: "420px", margin: "0 auto" }}>
            <button
              onClick={() => setMode(null)}
              style={{
                background: "none",
                border: "none",
                color: s.accent,
                cursor: "pointer",
                fontSize: "12px",
                marginBottom: "16px",
                opacity: 0.6,
              }}
            >
              ← モード選択
            </button>
            <div
              style={{
                background: "rgba(255,255,255,.05)",
                borderRadius: "16px",
                padding: "28px",
                border: "1px solid rgba(255,255,255,.1)",
              }}
            >
              <h3 style={{ marginBottom: "16px", fontWeight: 600 }}>🤝 ファシリテーション</h3>
              <div style={{ marginBottom: "14px" }}>
                <label style={{ fontSize: "12px", opacity: 0.5, marginBottom: "8px", display: "block" }}>
                  参加人数
                </label>
                <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                  {[4, 5, 6].map((n) => (
                    <button
                      key={n}
                      onClick={() => handlePlayerCount(n)}
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "10px",
                        border:
                          playerCount === n
                            ? `2px solid ${s.accent}`
                            : "1px solid rgba(255,255,255,.2)",
                        background: playerCount === n ? s.accent + "33" : "rgba(255,255,255,.05)",
                        color: "white",
                        fontSize: "16px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
                {playerNames.slice(0, playerCount).map((nm, i) => (
                  <input
                    key={i}
                    type="text"
                    placeholder={`参加者${i + 1}`}
                    value={nm}
                    onChange={(e) => {
                      const a = [...playerNames];
                      a[i] = e.target.value;
                      setPlayerNames(a);
                    }}
                    style={inp}
                  />
                ))}
              </div>
              <button
                onClick={go}
                style={{
                  width: "100%",
                  padding: "14px",
                  background: `linear-gradient(135deg,${s.accent},${s.accent}cc)`,
                  border: "none",
                  borderRadius: "10px",
                  color: s.grad[0],
                  fontWeight: 700,
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                ゲーム開始
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
