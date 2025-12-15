import Game from "./Game";
import BonusGame from "./BonusGame";
import Footer from "./Footer";
import Rules from "./Rules";

const Body = ({ mode, onHandlePick, toggleMode, showRules, onShowRules }) => {
  return (
    <>
      <div className="flex w-full flex-1 items-center justify-center">
        {mode === "normal" ? (
          <Game onPick={onHandlePick} />
        ) : (
          <BonusGame onPick={onHandlePick} />
        )}
      </div>

      <Footer
        mode={mode}
        onToggleMode={toggleMode}
        onToggleRules={onShowRules}
      />

      {showRules && <Rules mode={mode} onToggleRules={onShowRules} />}
    </>
  );
};

export default Body;
