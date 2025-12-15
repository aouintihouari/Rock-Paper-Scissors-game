import Token from "./Token";

import pentagonBg from "/images/bg-pentagon.svg";
import iconPaper from "/images/icon-paper.svg";
import iconScissors from "/images/icon-scissors.svg";
import iconRock from "/images/icon-rock.svg";
import iconLizard from "/images/icon-lizard.svg";
import iconSpock from "/images/icon-spock.svg";

const BonusGame = ({ onPick }) => {
  return (
    <div className="relative -mt-12 flex h-60 w-60 items-center justify-center text-sm md:mt-10 md:h-88 md:w-88">
      <img
        src={pentagonBg}
        alt="background pentagon"
        className="h-full w-full"
      />
      <Token
        name="scissors"
        icon={iconScissors}
        color="bg-gold-500"
        shadowColor="--color-gold-600"
        positionClasses="top-1 left-1/2 -translate-x-1/2 -translate-y-1/2"
        onClick={() => onPick("scissors")}
        size="small"
      />
      <Token
        name="paper"
        icon={iconPaper}
        color="bg-blue-500"
        shadowColor="--color-blue-700"
        positionClasses="top-[35%] right-[5%] translate-x-1/2 -translate-y-1/2"
        onClick={() => onPick("paper")}
        size="small"
      />
      <Token
        name="rock"
        icon={iconRock}
        color="bg-red-600"
        shadowColor="--color-red-800"
        positionClasses="bottom-0 right-[20%] translate-x-1/2 translate-y-1/2"
        onClick={() => onPick("rock")}
        size="small"
      />
      <Token
        name="lizard"
        icon={iconLizard}
        color="bg-purple-600"
        shadowColor="--color-purple-700"
        positionClasses="bottom-0 left-[20%] -translate-x-1/2 translate-y-1/2"
        onClick={() => onPick("lizard")}
        size="small"
      />
      <Token
        name="spock"
        icon={iconSpock}
        color="bg-light-blue-400"
        shadowColor="--color-light-blue-500"
        positionClasses="top-[35%] left-[5%] -translate-x-1/2 -translate-y-1/2"
        onClick={() => onPick("spock")}
        size="small"
      />
    </div>
  );
};

export default BonusGame;
