// App.jsx
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Score from "./components/Score";
import Body from "./components/Body";
import Play from "./components/Play";

const App = () => {
  const [mode, setMode] = useState("normal");
  const [score, setScore] = useState(0);
  const [showRules, setShowRules] = useState(false);
  const [playGame, setPlayGame] = useState(false);
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");

  const handlePick = (pick) => {
    setPlayerChoice(pick);
  };

  const toggleMode = () =>
    setMode((prev) => (prev === "normal" ? "bonus" : "normal"));

  const resetGame = () => {
    setPlayGame(false);
    setPlayerChoice("");
    setComputerChoice("");
  };

  useEffect(() => {
    const choices =
      mode === "normal"
        ? ["rock", "paper", "scissors"]
        : ["rock", "paper", "scissors", "lizard", "spock"];

    if (playerChoice) {
      const randomChoice = choices[Math.floor(Math.random() * choices.length)];
      setComputerChoice(randomChoice);
      setPlayGame(true);
    }
  }, [playerChoice, mode]);

  return (
    <main className="bg-main-radial font-barlow relative flex h-screen w-screen flex-col items-center overflow-hidden p-8 text-white">
      <Header mode={mode}>
        <Score score={score} />
      </Header>
      {playGame ? (
        <Play
          playerChoice={playerChoice}
          computerChoice={computerChoice}
          setScore={setScore}
          resetGame={resetGame}
        />
      ) : (
        <Body
          mode={mode}
          onHandlePick={handlePick}
          toggleMode={toggleMode}
          showRules={showRules}
          onShowRules={setShowRules}
        />
      )}
    </main>
  );
};

export default App;
