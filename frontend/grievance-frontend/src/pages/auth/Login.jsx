import { motion } from "framer-motion";
import AuthCard from "../../components/auth/AuthCard";
import LoginForm from "../../components/auth/LoginForm";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.22),_transparent_18%),radial-gradient(circle_at_bottom_left,_rgba(129,140,248,0.16),_transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,_rgba(15,23,42,0.96),_rgba(15,23,42,0.92))]" />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-3xl"
      >
        <motion.div
          className="pointer-events-none absolute left-8 top-16 h-24 w-24 rounded-full bg-cyan-500/20 blur-3xl"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute right-10 top-32 h-28 w-28 rounded-full bg-fuchsia-500/18 blur-3xl"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mb-10 text-center text-slate-200">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
            Secure access
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
            Welcome back — sign in to continue.
          </h2>
          <p className="mt-3 text-slate-300/80">
            Access your grievance dashboard with a polished, modern login experience.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto w-full max-w-md"
        >
          <AuthCard title="User Login" subtitle="Student / Faculty">
            <LoginForm />
          </AuthCard>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;