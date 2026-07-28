import { motion } from "framer-motion";
import GrievanceForm from "../../components/grievance/GrievanceForm";

function NewGrievance() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold text-white">New Grievance</h1>
          <p className="mt-3 text-slate-400 text-base">
            Submit your concern using the intelligent grievance form. Our system will help route it to the right department.
          </p>
        </div>
      </div>

      <GrievanceForm />
    </motion.div>
  );
}

export default NewGrievance;
