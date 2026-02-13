// --- パラメータ ---
export type ParamKey = "ec" | "mi" | "cu" | "di" | "mo";
export type ParamValues = Record<ParamKey, number>;

// --- 選択肢 ---
export interface Choice {
  id: string;
  l: string;
  e: ParamValues;
  fb: string;
}

// --- ストーリーページ ---
export interface StoryPage {
  text: string;
  speaker: string;
}

// --- シナリオ（1ターン分） ---
export interface Scenario {
  t: number;
  era: string;
  title: string;
  img: string;
  story: StoryPage[];
  desc: string;
  ch: Choice[];
}

// --- シリーズ背景色 ---
export interface SeriesBg {
  deep: string;
  storm: string;
  paper: string;
  warm: string;
  mist: string;
}

// --- シリーズ定義 ---
export interface Series {
  id: string;
  n: number;
  title: string;
  sub: string;
  period: string;
  icon: string;
  grad: [string, string];
  accent: string;
  accentLt: string;
  bg: SeriesBg;
  eduS: string;
  eduT: string;
}

// --- ランク ---
export interface Rank {
  min: number;
  r: string;
  label: string;
  solo: string;
  team: string;
}

// --- ゲーム設定 ---
export interface GameConfig {
  mode: "solo" | "facilitation";
  players: string[];
}

// --- 決断履歴 ---
export interface HistoryEntry {
  era: string;
  title: string;
  cl: string;
}

// --- 討論評価 ---
export interface DiscResult {
  name: string;
  sp: number;
  mo: boolean;
  ps: boolean;
  pc: boolean;
  cm: string;
  ds: number;
}

// --- ナレーション設定 ---
export interface NarrationConfig {
  voice: SpeechSynthesisVoice | null;
  rate: number;
  pitch: number;
  autoAdvance: boolean;
}

// --- ゲームフェーズ ---
export type GamePhase = "hub" | "mode" | "story" | "game" | "disc" | "results";
