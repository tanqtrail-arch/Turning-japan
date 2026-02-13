import { useState, useEffect, useCallback, useRef } from "react";

export interface NarrationState {
  /** 読み上げ中かどうか */
  isSpeaking: boolean;
  /** 一時停止中かどうか */
  isPaused: boolean;
  /** 読み上げ対応ブラウザか */
  isSupported: boolean;
  /** 日本語音声一覧 */
  voices: SpeechSynthesisVoice[];
  /** 選択中の音声 */
  selectedVoice: SpeechSynthesisVoice | null;
  /** 速度 (0.5–2.0) */
  rate: number;
  /** 読み上げ有効/無効 */
  enabled: boolean;
}

export interface NarrationActions {
  speak: (text: string, onEnd?: () => void) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setVoice: (voice: SpeechSynthesisVoice) => void;
  setRate: (rate: number) => void;
  setEnabled: (enabled: boolean) => void;
}

export function useNarration(): [NarrationState, NarrationActions] {
  const isSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const uttRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onEndRef = useRef<(() => void) | null>(null);

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [rate, setRate] = useState(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [enabled, setEnabled] = useState(true);

  // 音声リストの取得（非同期で読み込まれるブラウザ対応）
  useEffect(() => {
    if (!isSupported) return;
    synthRef.current = window.speechSynthesis;

    const loadVoices = () => {
      const all = synthRef.current!.getVoices();
      const ja = all.filter((v) => v.lang.startsWith("ja"));
      setVoices(ja);
      if (ja.length > 0 && !selectedVoice) {
        // デフォルトの日本語音声を選択
        const defaultVoice = ja.find((v) => v.default) || ja[0];
        setSelectedVoice(defaultVoice);
      }
    };

    loadVoices();
    synthRef.current.addEventListener("voiceschanged", loadVoices);
    return () => {
      synthRef.current?.removeEventListener("voiceschanged", loadVoices);
    };
  }, [isSupported]); // eslint-disable-line react-hooks/exhaustive-deps

  const stop = useCallback(() => {
    if (!synthRef.current) return;
    onEndRef.current = null;
    synthRef.current.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      if (!synthRef.current || !enabled) {
        onEnd?.();
        return;
      }

      // 前の発話を停止
      synthRef.current.cancel();

      const utt = new SpeechSynthesisUtterance(text);
      if (selectedVoice) utt.voice = selectedVoice;
      utt.lang = "ja-JP";
      utt.rate = rate;
      utt.pitch = 1.0;

      onEndRef.current = onEnd ?? null;

      utt.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utt.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        onEndRef.current?.();
      };
      utt.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      uttRef.current = utt;
      synthRef.current.speak(utt);
    },
    [enabled, selectedVoice, rate],
  );

  const pause = useCallback(() => {
    if (!synthRef.current) return;
    synthRef.current.pause();
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    if (!synthRef.current) return;
    synthRef.current.resume();
    setIsPaused(false);
  }, []);

  // コンポーネントアンマウント時にクリーンアップ
  useEffect(() => {
    return () => {
      synthRef.current?.cancel();
    };
  }, []);

  const state: NarrationState = {
    isSpeaking,
    isPaused,
    isSupported,
    voices,
    selectedVoice,
    rate,
    enabled,
  };

  const actions: NarrationActions = {
    speak,
    pause,
    resume,
    stop,
    setVoice: setSelectedVoice,
    setRate,
    setEnabled,
  };

  return [state, actions];
}
