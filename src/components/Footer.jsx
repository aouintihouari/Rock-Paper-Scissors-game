const Footer = ({ onToggleMode, onToggleRules }) => {
  return (
    <footer className="mb-20 flex w-full justify-between md:w-6/12">
      <button
        onClick={onToggleMode}
        className="hover:text-navy-900 z-50 cursor-pointer rounded-lg border border-white px-4 py-2 text-sm tracking-widest uppercase transition-colors duration-300 hover:scale-110 hover:bg-white"
      >
        <span>Mode</span>
      </button>
      <button
        onClick={onToggleRules}
        className="hover:text-navy-900 cursor-pointer rounded-lg border border-white px-8 py-2 text-sm tracking-widest uppercase transition-colors duration-300 hover:scale-110 hover:bg-white"
      >
        Rules
      </button>
    </footer>
  );
};

export default Footer;
