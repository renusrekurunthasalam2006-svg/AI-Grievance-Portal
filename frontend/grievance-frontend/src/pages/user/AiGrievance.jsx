import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, MessageCircle, ClipboardList, ShieldCheck } from "lucide-react";
import Button from "../../components/common/Button";

function AiGrievance() {
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleGenerate = (event) => {
    event.preventDefault();

    setSuggestion(
      `Draft suggestion based on your issue:\n\nTitle: ${
        input.split(" ").slice(0, 6).join(" ") || "Grievance summary"
      }\n\nDescription: ${input || "Please describe the issue in detail."}\n\nPriority: Please review and escalate if needed.`
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-400/80">
              AI Grievance Assistant
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white">
              Draft your grievance with intelligent guidance.
            </h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              Use the AI-powered interface to structure your report, suggest priorities,
              and preview a polished grievance statement before submission.
            </p>
          </div>

          <div className="rounded-[28px] bg-slate-950/95 border border-slate-800 p-6 shadow-xl shadow-slate-950/30">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-sky-500/10 px-4 py-3 text-sky-200">
              <Sparkles size={20} />
              <span className="text-sm font-medium">Instant summary & guidance</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/80 p-4 border border-slate-800">
                <p className="text-sm text-slate-400">Smart drafting</p>
                <p className="mt-2 text-white font-semibold">
                  Convert raw details into a clear and compelling grievance.
                </p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 border border-slate-800">
                <p className="text-sm text-slate-400">Priority advice</p>
                <p className="mt-2 text-white font-semibold">
                  Highlight urgency so your issue gets attention quickly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-[32px] border border-slate-800 bg-slate-950/85 p-8 shadow-2xl shadow-slate-950/20"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <MessageCircle size={24} />
            <h2 className="text-2xl font-semibold">Describe your grievance</h2>
          </div>
          <p className="mt-3 text-slate-400">
            Share the main issue, what happened, and why it needs resolution.
          </p>

          <form onSubmit={handleGenerate} className="mt-6 space-y-5">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              rows={8}
              placeholder="Type the grievance details here..."
              className="w-full rounded-3xl border border-slate-700 bg-slate-900/95 px-5 py-4 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  Suggested drafts are generated locally for preview only.
                </p>
              </div>
              <Button type="submit" variant="primary" disabled={!input.trim()}>
                Generate Draft
              </Button>
            </div>
          </form>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-[32px] border border-slate-800 bg-slate-950/85 p-8 shadow-2xl shadow-slate-950/20"
        >
          <div className="flex items-center gap-3 text-slate-200">
            <ClipboardList size={24} />
            <h2 className="text-2xl font-semibold">Draft preview</h2>
          </div>
          <p className="mt-3 text-slate-400">
            Use the draft below to fine-tune your grievance before submission.
          </p>

          <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/95 p-5 text-slate-200 min-h-[260px]">
            {suggestion ? (
              <pre className="whitespace-pre-wrap text-sm leading-7">{suggestion}</pre>
            ) : (
              <p className="text-slate-500">Enter details and click Generate Draft to see your AI-assisted grievance.</p>
            )}
          </div>

          <div className="mt-6 rounded-3xl bg-slate-900/90 p-5 border border-slate-800">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck size={18} />
              <span className="text-sm">Privacy note</span>
            </div>
            <p className="mt-3 text-slate-400 text-sm">
              Your text stays in the browser and is only used to preview a structured grievance draft.
            </p>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}

export default AiGrievance;
