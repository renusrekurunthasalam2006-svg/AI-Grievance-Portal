import { ClipboardList, Clock3, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { useDashboard } from "../../hooks/useDashboard";

import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import StatCard from "../../components/dashboard/StatCard";

function Dashboard() {
  const {
    data,
    isLoading,
    error,
  } = useDashboard();

  if (isLoading) return <Loader />;

  if (error) {
    return <p className="text-slate-200">Failed to load dashboard.</p>;
  }

  const dashboard = data.data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="rounded-[32px] border border-white/10 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
        <PageHeader
          title="Dashboard"
          subtitle="Your grievance summary at a glance."
          action={
            <Link to="/user/grievance/new">
              <Button>New Grievance</Button>
            </Link>
          }
        />
        <p className="text-sm text-slate-400 mt-1">
          Track submitted, in-progress and resolved cases with modern progress cards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total" value={dashboard.total} icon={ClipboardList} color="from-slate-500 to-slate-700" />

        <StatCard
          title="Submitted"
          value={dashboard.submitted}
          icon={AlertCircle}
          color="from-sky-500 to-cyan-500"
        />

        <StatCard
          title="In Progress"
          value={dashboard.in_progress}
          icon={Clock3}
          color="from-amber-500 to-orange-500"
        />

        <StatCard
          title="Resolved"
          value={dashboard.resolved}
          icon={CheckCircle}
          color="from-emerald-500 to-teal-500"
        />
      </div>
    </motion.div>
  );
}

export default Dashboard;
