import { useGameState } from "../hooks/useGameState";
import { useNarration } from "../hooks/useNarration";
import { SCENARIOS } from "../data/scenarios";
import { Hub } from "./Hub";
import { ModeSelect } from "./ModeSelect";
import { Story } from "./Story";
import { Decision } from "./Decision";
import { Discussion } from "./Discussion";
import { Results } from "./Results";

export function App() {
  const game = useGameState();
  const [narrationState, narrationActions] = useNarration();

  return (
    <>
      {game.phase === "hub" && <Hub onPick={game.pickSeries} done={game.done} />}

      {game.phase === "mode" && game.series && (
        <ModeSelect s={game.series} onGo={game.startGame} onBack={game.goToHub} />
      )}

      {game.phase === "story" && game.series && (
        <Story
          s={game.series}
          pages={SCENARIOS[game.series.id][game.turn].story}
          onDone={game.finishStory}
          narrationState={narrationState}
          narrationActions={narrationActions}
        />
      )}

      {game.phase === "game" && game.series && game.currentScenario && (
        <Decision
          s={game.series}
          sc={game.currentScenario}
          p={game.params}
          onChoice={game.makeChoice}
        />
      )}

      {game.phase === "disc" && game.series && game.config && (
        <Discussion
          s={game.series}
          players={game.config.players}
          onDone={game.finishDiscussion}
        />
      )}

      {game.phase === "results" && game.series && game.config && (
        <Results
          s={game.series}
          mode={game.config.mode}
          ns={game.nationalScore}
          dr={game.discResults}
          p={game.params}
          hist={game.history}
          onAgain={game.playAgain}
          onHub={game.goToHub}
        />
      )}
    </>
  );
}
