import { useState, useCallback } from "react";
import type { ParamValues, GameConfig, HistoryEntry, DiscResult, GamePhase, Choice, Series } from "../types";
import { SCENARIOS } from "../data/scenarios";
import { INITIAL_PARAMS } from "../data/constants";

export interface GameState {
  phase: GamePhase;
  series: Series | null;
  config: GameConfig | null;
  turn: number;
  params: ParamValues;
  history: HistoryEntry[];
  discResults: DiscResult[] | null;
  done: string[];
  nationalScore: number;
}

export function useGameState() {
  const [phase, setPhase] = useState<GamePhase>("hub");
  const [series, setSeries] = useState<Series | null>(null);
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [turn, setTurn] = useState(0);
  const [params, setParams] = useState<ParamValues>({ ...INITIAL_PARAMS });
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [discResults, setDiscResults] = useState<DiscResult[] | null>(null);
  const [done, setDone] = useState<string[]>([]);

  const nationalScore = Math.round(
    (params.ec + params.mi + params.cu + params.di + params.mo) / 5,
  );

  const currentScenarios = series ? SCENARIOS[series.id] : [];
  const currentScenario = currentScenarios[turn] ?? null;

  const pickSeries = useCallback((s: Series) => {
    setSeries(s);
    setPhase("mode");
  }, []);

  const startGame = useCallback((cfg: GameConfig) => {
    setConfig(cfg);
    setTurn(0);
    setParams({ ...INITIAL_PARAMS });
    setHistory([]);
    setDiscResults(null);
    setPhase("story");
  }, []);

  const finishStory = useCallback(() => {
    setPhase("game");
  }, []);

  const makeChoice = useCallback(
    (choice: Choice) => {
      const sc = currentScenarios[turn];
      if (!sc) return;

      const np = { ...params };
      for (const [k, v] of Object.entries(choice.e)) {
        const key = k as keyof ParamValues;
        np[key] = Math.max(0, Math.min(100, np[key] + v));
      }
      setParams(np);
      setHistory((h) => [...h, { era: sc.era, title: sc.title, cl: choice.l }]);

      if (turn < 6) {
        setTurn((t) => t + 1);
        setPhase("story");
      } else {
        setPhase(config?.mode === "facilitation" ? "disc" : "results");
      }
    },
    [currentScenarios, turn, params, config],
  );

  const finishDiscussion = useCallback((results: DiscResult[]) => {
    setDiscResults(results);
    setPhase("results");
  }, []);

  const playAgain = useCallback(() => {
    setTurn(0);
    setParams({ ...INITIAL_PARAMS });
    setHistory([]);
    setDiscResults(null);
    setPhase("mode");
  }, []);

  const goToHub = useCallback(() => {
    if (series && !done.includes(series.id)) {
      setDone((d) => [...d, series.id]);
    }
    setPhase("hub");
    setSeries(null);
    setConfig(null);
  }, [series, done]);

  return {
    // state
    phase,
    series,
    config,
    turn,
    params,
    history,
    discResults,
    done,
    nationalScore,
    currentScenario,

    // actions
    pickSeries,
    startGame,
    finishStory,
    makeChoice,
    finishDiscussion,
    playAgain,
    goToHub,
  };
}
