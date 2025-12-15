import normalModeLogo from "/images/logo.svg";
import bonusModeLogo from "/images/logo-bonus.svg";

const Header = ({ mode, children }) => {
  return (
    <header className="flex w-full items-center justify-between rounded-2xl border-2 border-zinc-100 p-4 md:w-175 md:p-5">
      <img
        src={mode === "normal" ? normalModeLogo : bonusModeLogo}
        alt={`${mode} mode logo`}
        className="h-auto w-auto pl-2 sm:w-36"
      />
      <div className="flex h-25 w-21 flex-col items-center justify-center rounded-lg bg-white px-10 py-4 md:min-w-33">
        <p className="text-xs font-bold tracking-widest text-blue-700">SCORE</p>
        {children}
      </div>
    </header>
  );
};

export default Header;
