import type { Series } from "../types";

export const SERIES: Series[] = [
  {
    id: "bakumatsu", n: 1, title: "幕末維新編", sub: "黒船から大正デモクラシーへ",
    period: "1853–1920", icon: "⚓",
    grad: ["#16213e", "#0f0f23"], accent: "#c9a84c", accentLt: "#e8d5a0",
    bg: { deep: "#16213e", storm: "#3d405b", paper: "#f5f0e8", warm: "#faf8f2", mist: "#e8e4dd" },
    eduS: "一つ一つの選択には正解も不正解もありません。\n大切なのは「なぜそう決断したか」を考えること。",
    eduT: "チームで話し合い、意見をぶつけ合い、\n一つの決断を導き出す。\nそれこそが民主主義の本質です。",
  },
  {
    id: "sengoku", n: 2, title: "戦国天下編", sub: "乱世を統べる者は誰か",
    period: "1560–1615", icon: "⚔️",
    grad: ["#1a0a00", "#2d1810"], accent: "#d4543a", accentLt: "#e8826e",
    bg: { deep: "#2d1810", storm: "#4a3728", paper: "#f2ebe0", warm: "#faf5ee", mist: "#e8e0d4" },
    eduS: "勝者だけでなく、敗者の選択にも学びがある。\n決断にはいつもリスクが伴う。",
    eduT: "「力で治めるか、知で治めるか」\nチームの議論が統治の本質を照らし出す。",
  },
  {
    id: "showa", n: 3, title: "昭和激動編", sub: "破壊と復興、そして奇跡",
    period: "1931–1964", icon: "🕊️",
    grad: ["#0a1628", "#111827"], accent: "#3b82f6", accentLt: "#93c5fd",
    bg: { deep: "#0f172a", storm: "#475569", paper: "#f0f4f8", warm: "#f8fafc", mist: "#e2e8f0" },
    eduS: "歴史の「もしも」を考えることは、\n未来の選択に備える最良の訓練です。",
    eduT: "戦争と平和の選択は、一人では決められない。\n多くの声に耳を傾けることの大切さを学ぶ。",
  },
];
