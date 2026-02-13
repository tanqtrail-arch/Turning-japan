import type { NarrationState, NarrationActions } from "../../hooks/useNarration";

interface Props {
  state: NarrationState;
  actions: NarrationActions;
  accent: string;
}

export function NarrationControls({ state, actions, accent }: Props) {
  if (!state.isSupported) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 14px",
        background: "rgba(255,255,255,.06)",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,.1)",
        flexWrap: "wrap",
      }}
    >
      {/* 有効/無効トグル */}
      <button
        onClick={() => {
          if (state.enabled) actions.stop();
          actions.setEnabled(!state.enabled);
        }}
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "8px",
          border: "1px solid " + (state.enabled ? accent : "rgba(255,255,255,.2)"),
          background: state.enabled ? accent + "22" : "transparent",
          color: "white",
          cursor: "pointer",
          fontSize: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        title={state.enabled ? "読み上げON" : "読み上げOFF"}
      >
        {state.enabled ? "🔊" : "🔇"}
      </button>

      {state.enabled && (
        <>
          {/* 再生/一時停止 */}
          {state.isSpeaking && (
            <button
              onClick={() => (state.isPaused ? actions.resume() : actions.pause())}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,.2)",
                background: "rgba(255,255,255,.08)",
                color: "white",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {state.isPaused ? "▶" : "⏸"}
            </button>
          )}

          {/* 速度 */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ fontSize: "10px", opacity: 0.5 }}>速度</span>
            {[0.8, 1.0, 1.3, 1.6].map((r) => (
              <button
                key={r}
                onClick={() => actions.setRate(r)}
                style={{
                  padding: "3px 7px",
                  borderRadius: "6px",
                  border:
                    state.rate === r
                      ? "1px solid " + accent
                      : "1px solid rgba(255,255,255,.15)",
                  background: state.rate === r ? accent + "22" : "transparent",
                  color: "white",
                  fontSize: "10px",
                  cursor: "pointer",
                  fontWeight: state.rate === r ? 700 : 400,
                }}
              >
                {r}x
              </button>
            ))}
          </div>

          {/* 音声選択（2つ以上ある場合のみ） */}
          {state.voices.length > 1 && (
            <select
              value={state.selectedVoice?.name ?? ""}
              onChange={(e) => {
                const v = state.voices.find((v) => v.name === e.target.value);
                if (v) actions.setVoice(v);
              }}
              style={{
                padding: "4px 8px",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,.15)",
                background: "rgba(255,255,255,.08)",
                color: "white",
                fontSize: "10px",
                maxWidth: "120px",
              }}
            >
              {state.voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
          )}
        </>
      )}
    </div>
  );
}
