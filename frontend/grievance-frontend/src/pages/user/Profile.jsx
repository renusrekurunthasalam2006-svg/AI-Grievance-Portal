import { motion } from "framer-motion";
import { User, Mail, ShieldCheck, CalendarDays, Star } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, index) => (
    <Star
      key={index}
      size={18}
      className={index < rating ? "text-amber-400" : "text-slate-700"}
    />
  ));
}

function Profile() {
  const { user } = useAuth();

  const profile = {
    name: user?.full_name || "Test User",
    email: user?.email || "test.user@example.com",
    role: user?.role?.replace("_", " ") || "Standard User",
    joined: user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Jan 01, 2024",
    department: "Student Affairs",
    grievanceRating: 4,
    openGrievances: 3,
    resolvedGrievances: 12,
    about:
      "This is a demo profile with sample grievance statistics and a clean, modern layout for the grievance portal."
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="rounded-[32px] border border-white/10 bg-slate-900/85 p-8 shadow-2xl shadow-slate-950/20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-400/80">Profile</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Your account details</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              A sample profile overview with test user details, grievance rating, and account stats.
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-[28px] bg-slate-950/95 border border-slate-800 px-5 py-4 shadow-lg shadow-slate-950/20">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white text-2xl font-bold">
              TU
            </div>
            <div>
              <p className="text-slate-400 text-sm">Profile badge</p>
              <h2 className="text-2xl font-semibold text-white">Test User</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-800 bg-slate-950/85 p-8 shadow-2xl shadow-slate-950/20">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] bg-slate-900/90 p-6 border border-slate-800">
              <div className="flex items-center gap-3 text-slate-300">
                <User size={20} />
                <span className="text-sm uppercase tracking-[0.18em] text-slate-400">Name</span>
              </div>
              <p className="mt-3 text-white text-xl font-semibold">{profile.name}</p>
            </div>
            <div className="rounded-[28px] bg-slate-900/90 p-6 border border-slate-800">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail size={20} />
                <span className="text-sm uppercase tracking-[0.18em] text-slate-400">Email</span>
              </div>
              <p className="mt-3 text-white text-xl font-semibold">{profile.email}</p>
            </div>
            <div className="rounded-[28px] bg-slate-900/90 p-6 border border-slate-800">
              <div className="flex items-center gap-3 text-slate-300">
                <ShieldCheck size={20} />
                <span className="text-sm uppercase tracking-[0.18em] text-slate-400">Status</span>
              </div>
              <p className="mt-3 text-white text-xl font-semibold">{profile.role}</p>
            </div>
            <div className="rounded-[28px] bg-slate-900/90 p-6 border border-slate-800">
              <div className="flex items-center gap-3 text-slate-300">
                <CalendarDays size={20} />
                <span className="text-sm uppercase tracking-[0.18em] text-slate-400">Joined</span>
              </div>
              <p className="mt-3 text-white text-xl font-semibold">{profile.joined}</p>
            </div>
          </div>

          <div className="mt-8 rounded-[28px] border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Grievance rating</p>
                <div className="mt-3 flex items-center gap-2">{renderStars(profile.grievanceRating)}</div>
              </div>
              <div className="rounded-3xl bg-slate-950/95 px-4 py-3 text-sm font-semibold text-slate-200 border border-slate-800">
                {profile.grievanceRating}.0 / 5.0
              </div>
            </div>
            <p className="mt-4 text-slate-400">
              This rating represents exemplary grievance tracking and resolution participation.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-800 bg-slate-950/85 p-8 shadow-2xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Quick actions</h2>
            <p className="mt-3 text-slate-400">These options help you manage your profile and grievance activity.</p>
            <div className="mt-6 grid gap-3">
              <button className="rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.01]">
                Edit profile details
              </button>
              <button className="rounded-3xl border border-slate-800 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800">
                View grievance history
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Profile;
