import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { useCategories } from "../../hooks/useCategories";
import { useCreateGrievance } from "../../hooks/useCreateGrievance";

const fieldAnimation = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function GrievanceForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { data: categories, isLoading } = useCategories();

  const createMutation = useCreateGrievance();

  const onSubmit = (formData) => {
    createMutation.mutate(formData, {
      onSuccess: () => {
        navigate("/user/grievances");
      },
    });
  };

  if (isLoading) {
    return <p className="text-slate-200">Loading categories...</p>;
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-[32px] border border-slate-800 bg-slate-900/85 p-8 shadow-2xl shadow-slate-950/20 space-y-6"
    >
      <div className="grid gap-6">
        <motion.div variants={fieldAnimation} transition={{ duration: 0.4 }}>
          <label className="block mb-2 text-sm font-medium text-slate-300">Category</label>
          <select
            {...register("category_id", {
              required: "Category is required",
            })}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          >
            <option value="" className="text-slate-500">
              Select Category
            </option>
            {categories?.data?.map((category) => (
              <option key={category.id} value={category.id}>
                {category.department_name} - {category.category_name}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-rose-300">{errors.category_id?.message}</p>
        </motion.div>

        <motion.div variants={fieldAnimation} transition={{ duration: 0.4, delay: 0.05 }}>
          <label className="block mb-2 text-sm font-medium text-slate-300">Title</label>
          <input
            type="text"
            {...register("title", {
              required: "Title is required",
            })}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          />
          <p className="mt-2 text-sm text-rose-300">{errors.title?.message}</p>
        </motion.div>

        <motion.div variants={fieldAnimation} transition={{ duration: 0.4, delay: 0.1 }}>
          <label className="block mb-2 text-sm font-medium text-slate-300">Description</label>
          <textarea
            rows={6}
            {...register("description", {
              required: "Description is required",
            })}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          />
          <p className="mt-2 text-sm text-rose-300">{errors.description?.message}</p>
        </motion.div>
      </div>

      <button
        type="submit"
        disabled={createMutation.isPending}
        className="w-full rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-xl shadow-sky-500/20 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {createMutation.isPending ? "Submitting..." : "Submit Grievance"}
      </button>
    </motion.form>
  );
}

export default GrievanceForm;
