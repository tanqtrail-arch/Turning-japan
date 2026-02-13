import { useState, useEffect } from "react";
import type { Series, ParamValues, HistoryEntry, DiscResult } from "../types";
import { getRank, RANK_COLORS } from "../data/constants";
import { Params } from "./ui/Params";
import { Particles } from "./ui/Particles";

interface Props {
  s: Series;
  mode: "solo" | "facilitation";
  ns: number;
  dr: DiscResult[] | null;
  p: ParamValues;
  hist: HistoryEntry[];
  onAgain: () => void;
  onHub: () => void;
}

export function Results({ s, mode, ns, dr, p, hist, onAgain, onHub }: Props) {
  const [rev, setRev] = useState(false);
  const [det, setDet] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setRev(true), 800);
    const b = setTimeout(() => setDet(true), 2000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const solo = mode === "solo";
  const sr = getRank(ns);

  const tr =
    dr?.map((d) => {
      const cs = Math.round(ns * 0.7 + d.ds * 0.3);
      return { ...d, cs, rk: getRank(cs) };
    }) ?? [];
  const ta = tr.length ? Math.round(tr.reduce((a, r) => a + r.cs, 0) / tr.length) : 0;
  const tkr = getRank(ta);
  const fr = solo ? sr : tkr;
  const fS = fr.r === "S";
  const rc = RANK_COLORS[fr.r] ?? RANK_COLORS.D;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(170deg,${s.grad[0]},${s.grad[1]},${fS ? "#2a1f00" : "#1a1a2e"})`,
        color: "white",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {fS && rev && <Particles color={s.accent} />}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "500px",
          height: "500px",
          background: `radial-gradient(circle,${fS ? s.accent + "18" : "rgba(255,255,255,.03)"},transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div style={{ maxWidth: "600px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "36px", animation: "fu .8s both" }}>
          <div style={{ fontSize: "11px", letterSpacing: "5px", color: s.accent, marginBottom: "6px" }}>
            {s.title} — FINAL RESULT
          </div>
          <h1 style={{ fontFamily: "'Shippori Mincho',serif", fontSize: "28px", fontWeight: 800 }}>
            最終結果
          </h1>
        </div>

        {/* ランク表示 */}
        {rev && (
          <div style={{ textAlign: "center", marginBottom: "32px", animation: "rr .8s both" }}>
            <div
              style={{
                width: "130px",
                height: "130px",
                margin: "0 auto 18px",
                borderRadius: "50%",
                background: `linear-gradient(135deg,${rc}44,${rc}22)`,
                border: `3px solid ${rc}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 50px ${rc}33`,
              }}
            >
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: 900,
                  fontFamily: "'Shippori Mincho',serif",
                  color: rc,
                  lineHeight: 1,
                }}
              >
                {fr.r}
              </div>
              <div style={{ fontSize: "10px", opacity: 0.7, marginTop: "2px" }}>RANK</div>
            </div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: 700,
                fontFamily: "'Shippori Mincho',serif",
                marginBottom: "4px",
                color: rc,
              }}
            >
              {fr.label}
            </div>
            <div style={{ fontSize: "12px", opacity: 0.5 }}>{solo ? fr.solo : fr.team}</div>
            {fS && (
              <div
                style={{
                  marginTop: "14px",
                  padding: "8px 22px",
                  display: "inline-block",
                  background:
                    "linear-gradient(90deg,transparent,rgba(201,168,76,.15),transparent)",
                  backgroundSize: "200% 100%",
                  animation: "sh 3s infinite",
                  borderRadius: "30px",
                  border: `1px solid ${s.accent}44`,
                  fontSize: "13px",
                  fontWeight: 600,
                  color: s.accent,
                }}
              >
                {s.title} Sランク達成
              </div>
            )}
          </div>
        )}

        {/* 詳細 */}
        {det && (
          <div style={{ animation: "fu .6s both" }}>
            {/* 国家スコア */}
            <div
              style={{
                background: "rgba(255,255,255,.05)",
                borderRadius: "16px",
                padding: "22px",
                border: "1px solid rgba(255,255,255,.08)",
                marginBottom: "14px",
              }}
            >
              <div style={{ fontSize: "11px", letterSpacing: "3px", marginBottom: "12px", opacity: 0.5 }}>
                🏛️ 国家総合スコア
              </div>
              <div
                style={{
                  fontSize: "44px",
                  fontWeight: 900,
                  fontFamily: "'Shippori Mincho',serif",
                  color: s.accent,
                  marginBottom: "14px",
                }}
              >
                {ns}
              </div>
              <Params p={p} accent={s.accent} />
            </div>

            {/* 討論参加度（チームのみ） */}
            {!solo && tr.length > 0 && (
              <div
                style={{
                  background: "rgba(255,255,255,.05)",
                  borderRadius: "16px",
                  padding: "22px",
                  border: "1px solid rgba(255,255,255,.08)",
                  marginBottom: "14px",
                }}
              >
                <div style={{ fontSize: "11px", letterSpacing: "3px", marginBottom: "12px", opacity: 0.5 }}>
                  🧭 討論参加度
                </div>
                {tr.map((t, i) => {
                  const c = RANK_COLORS[t.rk.r] ?? RANK_COLORS.D;
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px 14px",
                        background: "rgba(255,255,255,.03)",
                        borderRadius: "10px",
                        marginBottom: "6px",
                      }}
                    >
                      <div
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "8px",
                          background: c + "33",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 800,
                          fontSize: "13px",
                          color: c,
                        }}
                      >
                        {t.rk.r}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: "13px" }}>{t.name}</div>
                        <div style={{ fontSize: "10px", opacity: 0.4 }}>
                          国家{ns}×0.7 + 討論{t.ds}×0.3
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: "22px",
                          fontWeight: 900,
                          color: c,
                          fontFamily: "'Shippori Mincho',serif",
                        }}
                      >
                        {t.cs}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 決断の軌跡 */}
            <div
              style={{
                background: "rgba(255,255,255,.05)",
                borderRadius: "16px",
                padding: "22px",
                border: "1px solid rgba(255,255,255,.08)",
                marginBottom: "14px",
              }}
            >
              <div style={{ fontSize: "11px", letterSpacing: "3px", marginBottom: "12px", opacity: 0.5 }}>
                📜 決断の軌跡
              </div>
              {hist.map((h, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    padding: "8px 12px",
                    background: "rgba(255,255,255,.02)",
                    borderRadius: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: s.accent,
                      whiteSpace: "nowrap",
                      marginTop: "2px",
                    }}
                  >
                    {h.era}
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 600, marginBottom: "1px" }}>
                      {h.title}
                    </div>
                    <div style={{ fontSize: "11px", opacity: 0.4 }}>→ {h.cl}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 教育メッセージ */}
            <div
              style={{
                background: s.accent + "12",
                borderRadius: "16px",
                padding: "22px",
                border: `1px solid ${s.accent}22`,
                marginBottom: "20px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "13px", lineHeight: 1.8, opacity: 0.7, whiteSpace: "pre-line" }}>
                {solo ? s.eduS : s.eduT}
              </div>
            </div>

            {/* ボタン */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={onAgain}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: "rgba(255,255,255,.08)",
                  border: "1px solid rgba(255,255,255,.15)",
                  borderRadius: "12px",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "14px",
                  cursor: "pointer",
                  minWidth: "140px",
                }}
              >
                もう一度プレイ ↺
              </button>
              <button
                onClick={onHub}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: `linear-gradient(135deg,${s.accent},${s.accent}cc)`,
                  border: "none",
                  borderRadius: "12px",
                  color: s.grad[0],
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: "pointer",
                  minWidth: "140px",
                }}
              >
                シリーズ選択へ →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
