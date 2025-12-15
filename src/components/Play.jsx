import { useEffect, useState, useRef } from "react";
import Token from "./Token";

import iconPaper from "/images/icon-paper.svg";
import iconScissors from "/images/icon-scissors.svg";
import iconRock from "/images/icon-rock.svg";
import iconLizard from "/images/icon-lizard.svg";
import iconSpock from "/images/icon-spock.svg";

const Play = ({ playerChoice, computerChoice, setScore, resetGame }) => {
  const [result, setResult] = useState("");
  const effectRan = useRef(false);

  const tokenConfig = {
    paper: {
      icon: iconPaper,
      color: "bg-blue-500",
      shadowColor: "--color-blue-700",
    },
    scissors: {
      icon: iconScissors,
      color: "bg-gold-500",
      shadowColor: "--color-gold-600",
    },
    rock: {
      icon: iconRock,
      color: "bg-red-600",
      shadowColor: "--color-red-800",
    },
    lizard: {
      icon: iconLizard,
      color: "bg-purple-600",
      shadowColor: "--color-purple-700",
    },
    spock: {
      icon: iconSpock,
      color: "bg-light-blue-400",
      shadowColor: "--color-light-blue-500",
    },
  };

  const calculateResult = () => {
    if (playerChoice === computerChoice) return "DRAW";

    const rules = {
      rock: ["scissors", "lizard"],
      paper: ["rock", "spock"],
      scissors: ["paper", "lizard"],
      lizard: ["spock", "paper"],
      spock: ["scissors", "rock"],
    };

    if (rules[playerChoice].includes(computerChoice)) {
      setScore((prev) => prev + 1);
      return "YOU WIN";
    } else {
      setScore((prev) => (prev > 0 ? prev - 1 : 0));
      return "YOU LOSE";
    }
  };

  useEffect(() => {
    if (effectRan.current === false) {
      const gameResult = calculateResult();
      setResult(gameResult);
      effectRan.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const winnerRippleClass =
    "shadow-[0_0_0_20px_rgba(255,255,255,0.06),0_0_0_40px_rgba(255,255,255,0.04),0_0_0_70px_rgba(255,255,255,0.02)] md:shadow-[0_0_0_40px_rgba(255,255,255,0.04),0_0_0_80px_rgba(255,255,255,0.03),0_0_0_130px_rgba(255,255,255,0.02)] z-0";

  return (
    <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 items-center justify-items-center gap-x-16 gap-y-10 px-4 md:mt-20 md:grid-cols-3 md:gap-14 md:gap-x-25">
      <div className="flex flex-col-reverse items-center gap-4 md:col-start-1 md:flex-col md:gap-8">
        <span className="z-10 mt-4 text-center text-sm font-bold tracking-widest whitespace-nowrap text-white uppercase md:mt-0 md:text-xl">
          You Picked
        </span>
        <div
          className={`rounded-full ${result === "YOU WIN" ? winnerRippleClass : ""}`}
        >
          <Token
            name={playerChoice}
            icon={tokenConfig[playerChoice].icon}
            color={tokenConfig[playerChoice].color}
            shadowColor={tokenConfig[playerChoice].shadowColor}
            size="big"
            positionClasses="relative"
          />
        </div>
      </div>
      <div className="flex flex-col-reverse items-center gap-4 md:col-start-3 md:flex-col md:gap-8">
        <span className="z-10 mt-4 text-center text-sm font-bold tracking-widest whitespace-nowrap text-white uppercase md:mt-0 md:text-xl">
          The House Picked
        </span>
        <div
          className={`rounded-full ${result === "YOU LOSE" ? winnerRippleClass : ""}`}
        >
          <Token
            name={computerChoice}
            icon={tokenConfig[computerChoice].icon}
            color={tokenConfig[computerChoice].color}
            shadowColor={tokenConfig[computerChoice].shadowColor}
            size="big"
            positionClasses="relative"
          />
        </div>
      </div>
      <div className="z-20 col-span-2 mt-6 flex flex-col items-center justify-center gap-4 overflow-visible md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0">
        <h1 className="text-center text-5xl font-bold whitespace-nowrap text-white uppercase drop-shadow-lg">
          {result}
        </h1>
        <button
          onClick={resetGame}
          className="w-full min-w-50 cursor-pointer rounded-lg border border-transparent bg-white px-10 py-3 font-bold tracking-widest text-black uppercase shadow-lg transition-transform hover:scale-105 hover:border-white hover:text-red-500"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default Play;
