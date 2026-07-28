import { motion } from "framer-motion";
import { useMyGrievances } from "../../hooks/useMyGrievances";
import Badge from "../../components/common/Badge";

function MyGrievances() {
  const {
    data,
    isLoading,
    error,
  } = useMyGrievances();

  if (isLoading) {
    return <h2 className="text-slate-200">Loading...</h2>;
  }

  if (error) {
    return <h2 className="text-rose-300">Failed to load grievances.</h2>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold text-white">My Grievances</h1>
          <p className="text-slate-400 max-w-2xl">
            Review all of your submitted grievances, status updates, and resolution timelines in one place.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900/80 shadow-xl shadow-slate-950/20">
        <table className="min-w-full border-separate border-spacing-0">
          <thead className="bg-slate-950/95 text-slate-400 text-left text-sm uppercase tracking-[0.18em]">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((item) => (
              <tr key={item.id} className="border-b border-slate-800 transition hover:bg-slate-950/60">
                <td className="px-6 py-4 text-slate-100">{item.title}</td>
                <td className="px-6 py-4 text-slate-300">{item.category_name}</td>
                <td className="px-6 py-4">
                  <Badge status={item.status} />
                </td>
                <td className="px-6 py-4 text-slate-300">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default MyGrievances;
