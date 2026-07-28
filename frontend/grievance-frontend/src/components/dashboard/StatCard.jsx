import { motion } from "framer-motion";
import Card from "../common/Card";

function StatCard({
  title,
  value,
  icon: Icon,
  color = "from-sky-500 to-cyan-500",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Card className="h-full bg-slate-950/70 border-slate-800 shadow-2xl shadow-slate-950/20">
        <div className="flex h-full items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-slate-400 text-sm uppercase tracking-[0.18em] whitespace-nowrap">
              {title}
            </p>
            <h2 className="text-4xl font-semibold text-white mt-2">{value}</h2>
          </div>

          <div
            className={`inline-flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${color} text-white shadow-lg shadow-slate-950/20`}
          >
            <Icon size={28} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default StatCard;
