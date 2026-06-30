"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  Code2,
  Cpu,
  Gauge,
  GitBranch,
  Globe2,
  Layers,
  Lock,
  Scale,
  Sparkles,
  Zap,
} from "lucide-react";
import { SourcesCitation } from "@/components/SourcesCitation";

const frontierLabs = [
  {
    lab: "Anthropic",
    models: "Claude Opus 4.8, Claude Sonnet 4.6, Claude Haiku 4.5",
    color: "#ff006e",
    signal: "Top accessible model in several public leaderboards for coding and agentic work.",
    strengths: ["Long-horizon coding", "Careful writing and analysis", "Agent workflows"],
    weaknesses: ["Premium pricing at top tier", "Access-policy risk around newest frontier releases"],
  },
  {
    lab: "OpenAI",
    models: "GPT-5.5, GPT-5.5 Pro, GPT-5.4 mini/nano",
    color: "#00e5ff",
    signal: "Broad frontier suite with strong reasoning, multimodal, coding, and product integration.",
    strengths: ["General-purpose reliability", "Tool and agent ecosystem", "Multimodal products"],
    weaknesses: ["Highest-reasoning modes can be slower and costly", "Closed model transparency limits"],
  },
  {
    lab: "Google DeepMind",
    models: "Gemini 3.1 Pro, Gemini 3.5 Flash, Gemma open models",
    color: "#7b2fff",
    signal: "Public reviews consistently call out strong science, long context, and value tiers.",
    strengths: ["Long context", "Science and multimodal reasoning", "Fast value models"],
    weaknesses: ["Preview model churn", "Product/API capability differences can be confusing"],
  },
  {
    lab: "xAI",
    models: "Grok 4, Grok 4.3",
    color: "#06d6a0",
    signal: "Competitive general model family with a distinct real-time web and X data angle.",
    strengths: ["Real-time context", "Fast iteration", "Conversational style"],
    weaknesses: ["Fewer independent enterprise benchmarks", "Platform coupling may not fit every workflow"],
  },
  {
    lab: "Meta AI",
    models: "Llama 4 Scout, Llama 4 Maverick",
    color: "#48cae4",
    signal: "A major open-weight ecosystem anchor, especially for self-hosting and long-context experiments.",
    strengths: ["Open-weight ecosystem", "Deployment flexibility", "Long-context variants"],
    weaknesses: ["Frontier quality trails top closed models", "Operational burden shifts to the deployer"],
  },
  {
    lab: "DeepSeek",
    models: "DeepSeek V4 Pro, DeepSeek V4 Flash",
    color: "#fb5607",
    signal: "Public comparisons highlight unusually strong price/performance among open-weight and low-cost API options.",
    strengths: ["Low cost", "Coding value", "Open-weight options"],
    weaknesses: ["Procurement and data-sovereignty review needed", "Provider and hosting choices matter"],
  },
];

const reviewModels = [
  {
    model: "Claude Opus 4.8",
    lab: "Anthropic",
    type: "Closed frontier",
    bestFor: "Hard coding, long-form analysis, agents",
    strengths: "Independent reviews place it near the top of accessible models for intelligence and coding.",
    weaknesses: "Expensive for heavy workloads; newest Anthropic model access has become a policy-risk topic.",
    color: "#ff006e",
  },
  {
    model: "GPT-5.5",
    lab: "OpenAI",
    type: "Closed frontier",
    bestFor: "General assistant work, reasoning, tool use",
    strengths: "Strong all-around reasoning and broad product ecosystem across chat, coding, files, and agents.",
    weaknesses: "High-reasoning settings trade speed and cost for quality.",
    color: "#00e5ff",
  },
  {
    model: "Gemini 3.1 Pro",
    lab: "Google DeepMind",
    type: "Closed frontier",
    bestFor: "Science, multimodal, long context",
    strengths: "Often reviewed as a strong value frontier model with excellent context and scientific reasoning.",
    weaknesses: "Preview status and product differences can make capability planning harder.",
    color: "#7b2fff",
  },
  {
    model: "DeepSeek V4 Pro",
    lab: "DeepSeek",
    type: "Open-weight / API",
    bestFor: "Cost-sensitive coding and reasoning",
    strengths: "Strong intelligence-to-cost profile in public comparisons.",
    weaknesses: "Security, licensing, hosting, and data-handling reviews are essential for enterprise use.",
    color: "#fb5607",
  },
  {
    model: "Qwen 3.x",
    lab: "Alibaba",
    type: "Open-weight / proprietary variants",
    bestFor: "Multilingual and long-context applications",
    strengths: "Strong open-model ecosystem with clean-license options in parts of the family.",
    weaknesses: "Model naming and variant selection can be complex; benchmark results vary by size and mode.",
    color: "#ffaa00",
  },
  {
    model: "Llama 4 Scout",
    lab: "Meta AI",
    type: "Open-weight",
    bestFor: "Long-context self-hosted experiments",
    strengths: "Open-weight deployment flexibility and very large context-window positioning.",
    weaknesses: "Not the top choice for pure frontier reasoning or coding accuracy.",
    color: "#48cae4",
  },
];

const openModels = [
  {
    family: "DeepSeek V4",
    lab: "DeepSeek",
    role: "Best value open-weight/API contender",
    notes: "Strong low-cost coding and reasoning option; often used as a budget default with a frontier model for escalation.",
    caveat: "Review data governance and hosting before sensitive workloads.",
  },
  {
    family: "Qwen",
    lab: "Alibaba",
    role: "Multilingual and product-friendly open ecosystem",
    notes: "Good fit for multilingual products and commercial deployments where license clarity matters.",
    caveat: "Choose the exact size and license carefully.",
  },
  {
    family: "Kimi K2",
    lab: "Moonshot AI",
    role: "Agentic coding and long-context workflows",
    notes: "Public open-model reviews call it out for coding, planning, and long-context agent workflows.",
    caveat: "May require larger infrastructure than smaller local models.",
  },
  {
    family: "GLM",
    lab: "Zhipu AI",
    role: "Reasoning-heavy open-weight leader",
    notes: "Appears near the top of several open-model leaderboards for reasoning and coding-oriented benchmarks.",
    caveat: "Enterprise procurement teams should assess origin, license, and hosting risk.",
  },
  {
    family: "Gemma",
    lab: "Google",
    role: "Practical local deployment",
    notes: "Good capability-to-hardware tradeoff for developers who want a practical local model family.",
    caveat: "Smaller active models trade peak intelligence for local usability.",
  },
  {
    family: "Mistral / Mixtral",
    lab: "Mistral AI",
    role: "European open-model ecosystem",
    notes: "Useful for teams that want open deployment paths and European provider options.",
    caveat: "Compare current variants against newer DeepSeek, Qwen, GLM, and Gemma releases.",
  },
];

const evaluationSignals = [
  {
    icon: Brain,
    title: "General Intelligence",
    description: "Artificial Analysis blends multiple benchmark families into an intelligence index, useful for broad comparison but not a replacement for task-specific testing.",
  },
  {
    icon: Code2,
    title: "Coding",
    description: "SWE-bench and related coding leaderboards test real software issue resolution; scores depend heavily on scaffold, tools, and evaluation variant.",
  },
  {
    icon: Scale,
    title: "Human Preference",
    description: "LMArena captures blind user preferences, which is valuable for chat quality but can differ from enterprise reliability or cost needs.",
  },
  {
    icon: Gauge,
    title: "Cost and Speed",
    description: "The best model on a benchmark may not be the best model for high-volume production once latency, token price, and throughput matter.",
  },
];

const pageSources = [
  "artificial-analysis-leaderboard-2026",
  "artificial-analysis-index-2026",
  "lmarena-leaderboard-2026",
  "swe-bench-leaderboard",
  "huggingface-open-llm-leaderboard",
  "huggingface-open-source-llms-2026",
  "csis-frontier-model-access-2026",
];

export default function ModelsPage() {
  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16 overflow-hidden">
      <section className="relative border-b border-white/5">
        <div className="absolute inset-0 bg-linear-to-b from-[#071126] via-[#030a19] to-[#020818]" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -14, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-16 left-[10%] w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -18, 0], y: [0, 18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-24 right-[8%] w-96 h-96 rounded-full bg-purple-500/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-5"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
              >
                <Sparkles className="w-3 h-3" />
                MODEL LANDSCAPE
              </div>
              <h1
                className="text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.05 }}
              >
                Frontier labs, open models,
                <br />
                <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  and what they are best at.
                </span>
              </h1>
              <p
                className="text-slate-300 max-w-2xl mb-8"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.02rem", lineHeight: "1.8" }}
              >
                Public model reviews now show a more crowded frontier: Anthropic, OpenAI, Google,
                xAI, Meta, DeepSeek, Alibaba, Moonshot, Mistral, and Zhipu are competing across
                intelligence, coding, speed, price, context, and deployment control. This page
                summarizes where each class of model tends to shine and where the trade-offs show up.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/adoption"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-cyan-500/25"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
                >
                  Compare Access Barriers
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/trends"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all duration-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
                >
                  View Trends
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#050e24] min-h-[430px] shadow-2xl shadow-cyan-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
                  alt="Abstract AI model network visualization"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#020818] via-[#020818]/65 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Frontier labs", value: "6+", icon: Layers },
                    { label: "Open model families", value: "10+", icon: GitBranch },
                    { label: "Review axes", value: "4", icon: Gauge },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl bg-[#020818]/85 backdrop-blur-md border border-white/10 px-4 py-3"
                      >
                        <Icon className="w-4 h-4 text-cyan-400 mb-2" />
                        <div
                          className="text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25rem", fontWeight: 700 }}
                        >
                          {item.value}
                        </div>
                        <div
                          className="text-slate-400"
                          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}
                        >
                          {item.label}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
          >
            <Brain className="w-3 h-3" />
            FRONTIER AI LABS
          </div>
          <h2
            className="text-white mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.45rem", fontWeight: 700 }}
          >
            The closed frontier is no longer one race
          </h2>
          <p
            className="text-slate-400 max-w-3xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
          >
            Public reviews suggest the best model depends heavily on the workload. Coding,
            scientific reasoning, writing quality, low-latency chat, long-context retrieval, and
            cost-efficient agents now point to different winners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {frontierLabs.map((lab, index) => (
            <motion.div
              key={lab.lab}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-2xl bg-[#050e24] border border-white/5 p-6"
            >
              <div
                className="absolute inset-0 opacity-70"
                style={{ background: `radial-gradient(circle at top right, ${lab.color}18, transparent 48%)` }}
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3
                      className="text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.2rem", fontWeight: 700 }}
                    >
                      {lab.lab}
                    </h3>
                    <p
                      className="text-slate-500 mt-1"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", lineHeight: "1.5" }}
                    >
                      {lab.models}
                    </p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${lab.color}20`, border: `1px solid ${lab.color}30` }}
                  >
                    <Cpu className="w-5 h-5" style={{ color: lab.color }} />
                  </div>
                </div>
                <p
                  className="text-slate-300 mb-5"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.84rem", lineHeight: "1.65" }}
                >
                  {lab.signal}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p
                      className="mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.68rem", color: "#06d6a0", letterSpacing: "0.1em" }}
                    >
                      STRENGTHS
                    </p>
                    <div className="space-y-1.5">
                      {lab.strengths.map((item) => (
                        <div key={item} className="flex gap-2 text-slate-300" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem" }}>
                          <BadgeCheck className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p
                      className="mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.68rem", color: "#fb5607", letterSpacing: "0.1em" }}
                    >
                      WATCHOUTS
                    </p>
                    <div className="space-y-1.5">
                      {lab.weaknesses.map((item) => (
                        <div key={item} className="flex gap-2 text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem" }}>
                          <Lock className="w-3.5 h-3.5 text-orange-400 mt-0.5 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#040d1f] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Scale className="w-3 h-3" />
              PUBLIC MODEL REVIEWS
            </div>
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.35rem", fontWeight: 700 }}
            >
              Strengths and weaknesses by model
            </h2>
            <p
              className="text-slate-400 max-w-3xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              These summaries synthesize public leaderboards and reviews. They are best treated as
              starting points: serious teams should benchmark their own prompts, tools, data, and
              latency constraints.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {reviewModels.map((model, index) => (
              <motion.div
                key={model.model}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl bg-[#050e24] border border-white/5 p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: model.color }} />
                      <span className="text-slate-500" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>
                        {model.lab} - {model.type}
                      </span>
                    </div>
                    <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem", fontWeight: 700 }}>
                      {model.model}
                    </h3>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 border border-white/10 bg-white/5 text-slate-300"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem" }}
                  >
                    {model.bestFor}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/3 border border-white/5 p-4">
                    <p className="text-green-400 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em" }}>
                      STRENGTH
                    </p>
                    <p className="text-slate-300" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.6" }}>
                      {model.strengths}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/3 border border-white/5 p-4">
                    <p className="text-orange-400 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em" }}>
                      WEAKNESS
                    </p>
                    <p className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.6" }}>
                      {model.weaknesses}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <GitBranch className="w-3 h-3" />
              OPEN-SOURCE AND OPEN-WEIGHT
            </div>
            <h2 className="text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.35rem", fontWeight: 700 }}>
              Open models trade peak frontier quality for control
            </h2>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.98rem", lineHeight: "1.75" }}>
              The practical open-source conversation is really about open weights, licensing,
              hardware, security review, and deployment control. Some open models are strong enough
              to be production defaults, while top closed models remain useful escalation targets.
            </p>
            <div className="rounded-2xl bg-[#050e24] border border-white/5 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Globe2 className="w-4 h-4 text-cyan-400" />
                <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}>
                  Deployment questions
                </h3>
              </div>
              <div className="space-y-2">
                {[
                  "Can the model be used commercially under the license?",
                  "Can your hardware run it with acceptable speed and context?",
                  "Who hosts inference, logs prompts, and handles data residency?",
                  "Does the benchmark reflect your actual workflow?",
                ].map((item) => (
                  <div key={item} className="flex gap-2 text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: "1.6" }}>
                    <Zap className="w-3.5 h-3.5 text-cyan-400 mt-1 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {openModels.map((model, index) => (
              <motion.div
                key={model.family}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl bg-[#050e24] border border-white/5 p-5"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem", fontWeight: 700 }}>
                      {model.family}
                    </h3>
                    <p className="text-slate-500" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>
                      {model.lab}
                    </p>
                  </div>
                  <Cpu className="w-5 h-5 text-cyan-400" />
                </div>
                <p className="text-cyan-400 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}>
                  {model.role}
                </p>
                <p className="text-slate-300 mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.65" }}>
                  {model.notes}
                </p>
                <p className="text-slate-500" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem", lineHeight: "1.55" }}>
                  {model.caveat}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#040d1f] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Gauge className="w-3 h-3" />
              HOW TO READ MODEL REVIEWS
            </div>
            <h2 className="text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.3rem", fontWeight: 700 }}>
              Benchmarks answer different questions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {evaluationSignals.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="rounded-2xl bg-[#050e24] border border-white/5 p-6"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}>
                    {item.title}
                  </h3>
                  <p className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.65" }}>
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SourcesCitation sourceIds={pageSources} />
      </section>
    </div>
  );
}
