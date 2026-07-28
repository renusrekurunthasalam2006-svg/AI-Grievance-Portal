import { motion } from "framer-motion";

function AuthCard({ title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="relative overflow-hidden w-full max-w-md rounded-[34px] border border-slate-700/60 bg-slate-900/85 p-8 shadow-[0_28px_70px_rgba(15,23,42,0.35)] backdrop-blur-xl"
    >
      <div className="absolute -left-16 top-[-30%] h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute right-0 top-12 h-48 w-48 rounded-full bg-fuchsia-500/15 blur-3xl" />

      <div className="relative text-center mb-8">
        <p className="text-xs uppercase tracking-[0.45em] text-cyan-300/70">
          Sign in securely
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <p className="text-sm text-slate-300 mt-2">{subtitle}</p>
      </div>

      <div className="relative rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.08)]">
        {children}
      </div>
    </motion.div>
  );
}

export default AuthCard;