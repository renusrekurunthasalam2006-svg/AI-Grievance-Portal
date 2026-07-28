import { motion } from "framer-motion";
import AuthCard from "../../components/auth/AuthCard";
import LoginForm from "../../components/auth/LoginForm";
import GoogleButton from "../../components/auth/GoogleButton";

function AdminLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.22),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_25%)]" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="mb-10 text-center text-slate-200">
          <p className="text-base uppercase tracking-[0.35em] text-sky-300/80">
            Admin access
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">
            Manage grievances with confidence.
          </h2>
          <p className="mt-3 text-slate-300/80">
            Use your admin credentials or continue with Google for quick access.
          </p>
        </div>

        <AuthCard title="Admin Login" subtitle="Department Admin / Super Admin">
          <LoginForm />

          <div className="my-6 text-center text-slate-400">OR</div>

          <GoogleButton />
        </AuthCard>
      </motion.div>
    </div>
  );
}

export default AdminLogin;
