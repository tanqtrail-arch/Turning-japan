import type { Rank, ParamKey } from "../types";

export const RANKS: Rank[] = [
  { min: 90, r: "S", label: "伝説の指導者", solo: "優秀な判断者", team: "優秀な民主主義の運営者" },
  { min: 75, r: "A", label: "名君", solo: "卓越した判断者", team: "優れた議論の担い手" },
  { min: 60, r: "B", label: "賢明な為政者", solo: "堅実な判断者", team: "協力的な参加者" },
  { min: 40, r: "C", label: "凡庸な指導者", solo: "発展途上の判断者", team: "成長中の参加者" },
  { min: 0, r: "D", label: "混迷の時代", solo: "学びの途中", team: "次回に期待" },
];

export const getRank = (score: number): Rank =>
  RANKS.find((r) => score >= r.min) || RANKS[4];

export const RANK_COLORS: Record<string, string> = {
  S: "#FFD700",
  A: "#C0C0C0",
  B: "#CD7F32",
  C: "#8B8B8B",
  D: "#4A4A4A",
};

export const PARAM_LABELS: Record<ParamKey, string> = {
  ec: "経済",
  mi: "軍事",
  cu: "文化",
  di: "外交",
  mo: "民心",
};

export const PARAM_ICONS: Record<ParamKey, string> = {
  ec: "💰",
  mi: "⚔️",
  cu: "🏛️",
  di: "🌍",
  mo: "❤️",
};

export const INITIAL_PARAMS = { ec: 50, mi: 50, cu: 50, di: 50, mo: 50 } as const;
