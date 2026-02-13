import { useState, useEffect, useCallback } from "react";
import type { Series, StoryPage } from "../types";
import type { NarrationState, NarrationActions } from "../hooks/useNarration";
import { NarrationControls } from "./ui/NarrationControls";

interface Props {
  s: Series;
  pages: StoryPage[];
  onDone: () => void;
  narrationState: NarrationState;
  narrationActions: NarrationActions;
}

export function Story({ s, pages, onDone, narrationState, narrationActions }: Props) {
  const [idx, setIdx] = useState(0);
  const pg = pages[idx];
  const last = idx === pages.length - 1;

  // スライドが変わるたびに自動読み上げ
  const speakCurrent = useCallback(() => {
    if (!narrationState.enabled) return;
    // テキスト中の改行を自然なポーズに
    const cleanText = pg.text.replace(/\n/g, "、");
    narrationActions.speak(cleanText, () => {
      // 読み上げ完了後、最終ページでなければ自動で次へ
      if (!last) {
        setIdx((i) => i + 1);
      }
    });
  }, [pg.text, last, narrationState.enabled, narrationActions]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    speakCurrent();
    return () => {
      narrationActions.stop();
    };
  }, [idx]); // eslint-disable-line react-hooks/exhaustive-deps

  // ページ切り替え時にリセット
  useEffect(() => {
    setIdx(0);
  }, [pages]);

  const goNext = () => {
    narrationActions.stop();
    if (last) {
      onDone();
    } else {
      setIdx((i) => i + 1);
    }
  };

  const goPrev = () => {
    if (idx > 0) {
      narrationActions.stop();
      setIdx((i) => i - 1);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(170deg,${s.bg.deep},${s.bg.storm})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        color: "white",
      }}
    >
      <div style={{ maxWidth: "560px", width: "100%", animation: "fu .5s both" }}>
        {/* ナレーション操作パネル */}
        <div style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }}>
          <NarrationControls state={narrationState} actions={narrationActions} accent={s.accent} />
        </div>

        {/* プログレスドット */}
        <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "28px" }}>
          {pages.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === idx ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i <= idx ? s.accent : s.accent + "33",
                transition: "all .3s",
              }}
            />
          ))}
        </div>

        {/* 話者バッジ */}
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <span
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: "20px",
              background: s.accent + "22",
              border: `1px solid ${s.accent}44`,
              fontSize: "13px",
              color: s.accent,
              fontWeight: 600,
            }}
          >
            {pg.speaker}
          </span>
        </div>

        {/* 読み上げ中インジケータ */}
        {narrationState.isSpeaking && !narrationState.isPaused && (
          <div style={{ textAlign: "center", marginBottom: "8px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "11px",
                color: s.accent,
                opacity: 0.7,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: s.accent,
                  animation: "si 1s ease-in-out infinite alternate",
                }}
              />
              読み上げ中...
            </span>
          </div>
        )}

        {/* テキストカード */}
        <div
          key={idx}
          style={{
            background: "rgba(255,255,255,.06)",
            borderRadius: "20px",
            padding: "32px 28px",
            border: "1px solid rgba(255,255,255,.1)",
            marginBottom: "28px",
            minHeight: "180px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "si .4s both",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              lineHeight: 2,
              textAlign: "center",
              whiteSpace: "pre-line",
              fontWeight: 300,
              letterSpacing: ".5px",
            }}
          >
            {pg.text}
          </p>
        </div>

        {/* ナビゲーションボタン */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          {idx > 0 && (
            <button
              onClick={goPrev}
              style={{
                padding: "12px 24px",
                background: "rgba(255,255,255,.08)",
                border: "1px solid rgba(255,255,255,.15)",
                borderRadius: "10px",
                color: "white",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              ← 戻る
            </button>
          )}
          <button
            onClick={goNext}
            style={{
              padding: "12px 32px",
              background: last
                ? `linear-gradient(135deg,${s.accent},${s.accent}cc)`
                : "rgba(255,255,255,.1)",
              border: last ? "none" : "1px solid rgba(255,255,255,.2)",
              borderRadius: "10px",
              color: last ? s.grad[0] : "white",
              fontWeight: last ? 700 : 500,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {last ? "⚖️ 決断へ進む" : "次へ →"}
          </button>
        </div>
      </div>
    </div>
  );
}
