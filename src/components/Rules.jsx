import rules from "/images/image-rules.svg";
import rulesBonus from "/images/image-rules-bonus.svg";
import closeIcon from "/images/icon-close.svg";

const Rules = ({ mode, onToggleRules }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => onToggleRules(false)}
      />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between bg-white p-8 md:block md:h-auto md:w-100 md:rounded-lg md:p-8">
        <div className="flex w-full items-center justify-center md:mb-8 md:justify-between">
          <h2 className="text-navy-900 text-3xl font-bold">RULES</h2>
          <button
            onClick={() => onToggleRules(false)}
            className="hidden cursor-pointer transition-opacity hover:opacity-50 md:block"
          >
            <img src={closeIcon} alt="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="my-4 flex flex-1 items-center justify-center">
          <img
            src={mode === "normal" ? rules : rulesBonus}
            alt="rules diagram"
            className="p-4"
          />
        </div>
        <button
          onClick={() => onToggleRules(false)}
          className="cursor-pointer pb-4 transition-opacity hover:opacity-50 md:hidden"
        >
          <img src={closeIcon} alt="close" className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default Rules;
