function Button({
  children,
  type = "button",
  onClick,
  variant = "primary",
  disabled = false,
}) {
  const styles = {
    primary:
      "rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20 hover:from-sky-400 hover:to-indigo-500",
    secondary:
      "rounded-3xl bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700",
    danger:
      "rounded-3xl bg-red-600 text-white shadow-lg shadow-red-500/20 hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-3 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;
