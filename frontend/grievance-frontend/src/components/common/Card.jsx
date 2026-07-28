function Card({
  children,
  className = "",
}) {
  return (
    <div
      className={`rounded-[28px] border border-slate-800 bg-slate-950/85 p-6 shadow-2xl shadow-slate-950/20 ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
