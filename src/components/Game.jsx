import Token from "./Token";

import triangleBg from "/images/bg-triangle.svg";
import iconPaper from "/images/icon-paper.svg";
import iconScissors from "/images/icon-scissors.svg";
import iconRock from "/images/icon-rock.svg";

const Game = ({ onPick }) => {
  return (
    <div className="relative mt-12 flex h-60 w-[18rem] items-center justify-center md:h-80 md:w-100">
      <img
        src={triangleBg}
        alt="background triangle"
        className="h-full w-full"
      />
      <Token
        name="paper"
        icon={iconPaper}
        color="bg-blue-500"
        shadowColor="--color-blue-700"
        positionClasses="top-5 left-5 md:top-10 md:left-10 -translate-x-1/2 -translate-y-1/2"
        onClick={() => onPick("paper")}
      />
      <Token
        name="scissors"
        icon={iconScissors}
        color="bg-gold-500"
        shadowColor="--color-gold-600"
        positionClasses="top-5 right-5 md:top-10 md:right-10 translate-x-1/2 -translate-y-1/2"
        onClick={() => onPick("scissors")}
      />
      <Token
        name="rock"
        icon={iconRock}
        color="bg-red-600"
        shadowColor="--color-red-800"
        positionClasses="bottom-5 left-1/2 -translate-x-1/2 translate-y-1/2"
        onClick={() => onPick("rock")}
      />
    </div>
  );
};

export default Game;
