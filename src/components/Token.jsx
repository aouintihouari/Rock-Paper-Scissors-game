const Token = ({
  name,
  icon,
  color,
  shadowColor,
  positionClasses = "",
  onClick,
  size = "normal",
}) => {
  const classes = {
    small: {
      button: "h-24 w-24 sm:h-32 sm:w-32 shadow-[0_6px_0_var(--shadow-color)]",
      inner: "h-18 w-18 sm:h-24 sm:w-24",
      icon: "h-8 sm:h-10",
    },
    normal: {
      button: "h-32 w-32 sm:h-40 sm:w-40 shadow-[0_6px_0_var(--shadow-color)]",
      inner: "h-24 w-24 sm:h-30 sm:w-30",
      icon: "h-12 sm:h-14",
    },
    big: {
      button:
        "h-32 w-32 sm:h-72 sm:w-72 shadow-[0_6px_0_var(--shadow-color)] sm:shadow-[0_12px_0_var(--shadow-color)]",
      inner: "h-24 w-24 sm:h-56 sm:w-56",
      icon: "h-10 sm:h-28",
    },
  };

  const currentSize = classes[size] || classes.normal;
  const style = { "--shadow-color": `var(${shadowColor})` };

  return (
    <button
      style={style}
      onClick={onClick}
      className={`absolute flex cursor-pointer items-center justify-center rounded-full border-none transition-transform hover:scale-105 active:scale-95 ${currentSize.button} ${color} ${positionClasses}`}
    >
      <div
        className={`flex items-center justify-center rounded-full bg-white shadow-[inset_0_4px_0_rgba(0,0,0,0.15)] ${currentSize.inner}`}
      >
        <img src={icon} alt={name} className={`${currentSize.icon} w-auto`} />
      </div>
    </button>
  );
};

export default Token;
