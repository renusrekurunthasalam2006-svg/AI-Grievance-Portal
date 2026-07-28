import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useLogin } from "../../hooks/useLogin";
import { useAuth } from "../../contexts/AuthContext";

const fieldVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (values) => {
    mutate(values, {
      onSuccess: (response) => {
        const { token, user } = response.data;
        const mode = user.role === "user" ? "user" : "user";

        login({
          token,
          user,
          mode,
        });

        toast.success(response.message);
        navigate(mode === "admin" ? "/admin/dashboard" : "/user");
        reset();
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message || "Login Failed");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" autoComplete="off">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fieldVariant}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <label className="block mb-3 text-sm font-semibold text-slate-300">
          Username
        </label>
        <input
          {...register("username")}
          className="w-full rounded-[24px] border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          placeholder="Enter username"
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fieldVariant}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 }}
      >
        <label className="block mb-3 text-sm font-semibold text-slate-300">
          Password
        </label>
        <input
          type="password"
          {...register("password")}
          className="w-full rounded-[24px] border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20"
          placeholder="Enter password"
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fieldVariant}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.16 }}
      >
        <div className="flex items-center justify-between text-sm text-slate-400">
          <p>Secure login</p>
          <span className="rounded-full bg-slate-800/80 px-3 py-1 text-slate-200">
            Fast access
          </span>
        </div>

        <button
          disabled={isPending}
          type="submit"
          className="mt-4 w-full rounded-[24px] bg-gradient-to-r from-cyan-500 via-sky-600 to-fuchsia-500 px-5 py-3 text-base font-semibold text-white shadow-[0_18px_40px_rgba(56,189,248,0.25)] transition duration-300 hover:scale-[1.01] hover:shadow-[0_22px_60px_rgba(168,85,247,0.24)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>
      </motion.div>
    </form>
  );
}

export default LoginForm;
