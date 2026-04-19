"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeDollarSign,
  BrainCircuit,
  Cpu,
  DollarSign,
  HardDrive,
  Lock,
  ShieldAlert,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";
import { SourcesCitation } from "@/components/SourcesCitation";

const barrierStats = [
  {
    value: "5",
    label: "Core barriers",
    description: "Affordability, hardware, connectivity, literacy, and trust often compound instead of appearing one at a time.",
  },
  {
    value: "$20-$200",
    label: "Hosted premium access / month",
    description: "Public consumer pricing now spans from one basic paid tier to several high-usage flagship subscriptions.",
  },
  {
    value: "$2K-$6K+",
    label: "Serious local setup",
    description: "A machine capable of comfortable local inference often costs far more than a yearly hosted AI subscription.",
  },
  {
    value: "32 GB",
    label: "VRAM on a flagship GPU",
    description: "Even top-end consumer hardware still forces trade-offs on model size, speed, and parallel workflows.",
  },
];

const barriers = [
  {
    icon: DollarSign,
    title: "The subscription wall",
    color: "#00e5ff",
    score: 88,
    description:
      "Free tiers are enough for sampling, but consistent access to the strongest models, larger context windows, agents, and higher limits increasingly lives behind paid plans.",
    impact:
      "For many students, independent creators, and job seekers, paying for just one flagship tool competes directly with rent, transit, food, or phone bills.",
  },
  {
    icon: Cpu,
    title: "Hardware is still a gatekeeper",
    color: "#7b2fff",
    score: 82,
    description:
      "Running models locally is empowering, but good performance depends on RAM, VRAM, SSD speed, thermals, and enough compute to make experimentation practical instead of frustrating.",
    impact:
      "People without a strong workstation are pushed back to the cloud, where ongoing subscription or API spend replaces one-time hardware spend.",
  },
  {
    icon: Wifi,
    title: "Bandwidth and cloud dependence",
    color: "#06d6a0",
    score: 74,
    description:
      "A lot of cutting-edge AI remains easiest to use through hosted services, which assumes stable internet, modern devices, and geographies where plans are actually available.",
    impact:
      "Weak connectivity turns AI from an everyday productivity layer into an occasional luxury tool.",
  },
  {
    icon: BrainCircuit,
    title: "Skills and workflow friction",
    color: "#fb5607",
    score: 69,
    description:
      "Effective adoption is not just access. People need prompting skill, evaluation habits, privacy awareness, and time to fit AI into real work without creating new errors.",
    impact:
      "A user can technically have access to a strong model and still get very little value from it.",
  },
  {
    icon: ShieldAlert,
    title: "Trust, policy, and risk",
    color: "#ff006e",
    score: 72,
    description:
      "Organizations slow down when they cannot answer who owns the outputs, where data is stored, how errors are audited, or whether the tool is acceptable in regulated workflows.",
    impact:
      "Risk-sensitive sectors often adopt last, even when the productivity case is already obvious.",
  },
];

const accessPlans = [
  {
    title: "Entry paid access",
    monthly: "$20-$25/mo",
    color: "#00e5ff",
    audience: "One paid assistant for school, writing, research, or light coding.",
    items: [
      "ChatGPT Plus: $20/month",
      "Claude Pro: $20/month",
      "Google AI Pro: $19.99/month",
    ],
  },
  {
    title: "Flagship solo stack",
    monthly: "$100-$220/mo",
    color: "#7b2fff",
    audience: "One user paying for heavier limits, longer sessions, or premium coding and research workflows.",
    items: [
      "ChatGPT Pro tiers: $100 or $200/month",
      "Claude Max tiers: $100 or $200/month",
      "Adding a second model can push a single-user stack above $200/month",
    ],
  },
  {
    title: "Cross-model builder workflow",
    monthly: "$220-$450+/mo",
    color: "#06d6a0",
    audience: "A creator or builder combining multiple premium assistants, storage, and extra usage outside flat subscriptions.",
    items: [
      "Two top-tier subscriptions can already land in the low hundreds monthly",
      "API spend, credits, or team seats add on top",
      "The convenience premium grows fast once AI becomes part of daily work",
    ],
  },
];

const localTiers = [
  {
    title: "Cloud-first device",
    budget: "$800-$1,500",
    color: "#48cae4",
    capability: 28,
    notes:
      "Good laptop, browser access, and a subscription get you into modern AI quickly, but you still depend on hosted tools.",
  },
  {
    title: "Local tinkering workstation",
    budget: "$2,000-$3,500",
    color: "#7b2fff",
    capability: 58,
    notes:
      "Enough for smaller or quantized local models, experimentation, and basic coding workflows, especially with strong RAM and fast storage.",
  },
  {
    title: "High-end local rig",
    budget: "$4,000-$8,000+",
    color: "#ff006e",
    capability: 82,
    notes:
      "The closest consumer path to comfortable local AI, but the upfront cost, power draw, and component scarcity still put it out of reach for many users.",
  },
];

const unlocks = [
  {
    icon: BadgeDollarSign,
    title: "Cheaper frontier access",
    description:
      "Lower-priced tiers, education discounts, and fair regional pricing would do more for adoption than yet another premium bundle.",
    color: "#00e5ff",
  },
  {
    icon: HardDrive,
    title: "More efficient open models",
    description:
      "Smaller, stronger open models make local use realistic on modest hardware instead of reserving privacy and control for the wealthy.",
    color: "#7b2fff",
  },
  {
    icon: Users,
    title: "Shared infrastructure",
    description:
      "Libraries, schools, labs, startups, and public institutions can reduce barriers by offering pooled compute and guided access.",
    color: "#06d6a0",
  },
  {
    icon: Lock,
    title: "Clearer trust rules",
    description:
      "People adopt faster when privacy, safety, and acceptable-use boundaries are explicit instead of buried in policy pages.",
    color: "#fb5607",
  },
];

const pageSources = [
  "stanford-ai-index-2025",
  "microsoft-ai-diffusion-2025",
  "deloitte-state-of-ai-2026",
  "openai-chatgpt-pricing",
  "anthropic-pricing",
  "google-ai-pro-pricing",
  "nvidia-rtx-5090-launch",
  "apple-mac-studio-pricing",
];

export default function AdoptionPage() {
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
          animate={{ x: [0, 18, 0], y: [0, -12, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 left-[12%] w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -22, 0], y: [0, 16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 right-[10%] w-80 h-80 rounded-full bg-purple-500/10 blur-3xl"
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
                ADOPTION BARRIERS
              </div>
              <h1
                className="text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.05 }}
              >
                AI adoption is rising.
                <br />
                <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Equal access is not.
                </span>
              </h1>
              <p
                className="text-slate-300 max-w-2xl mb-8"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.02rem", lineHeight: "1.8" }}
              >
                The biggest constraint is no longer awareness. It is the stack of money, devices,
                bandwidth, skills, and trust needed to use strong models consistently. Hosted AI is
                getting better, but premium access can become a recurring bill. Local AI offers
                control, yet meaningful local performance still depends on expensive hardware.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/research"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-cyan-500/25"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
                >
                  Explore Research
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/impacts"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all duration-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
                >
                  Why It Matters
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#050e24] min-h-[420px] shadow-2xl shadow-cyan-500/10">
                <div className="absolute inset-0">
                  <Image
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80"
                    alt="Person working with AI tools on a laptop"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-[#020818] via-[#020818]/55 to-transparent" />
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-5 right-5 rounded-2xl bg-[#020818]/85 backdrop-blur-md border border-cyan-500/20 px-4 py-3"
                >
                  <div
                    className="text-cyan-400"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.35rem" }}
                  >
                    $100-$200
                  </div>
                  <p
                    className="text-slate-300"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem", lineHeight: "1.5" }}
                  >
                    High-usage flagship subscriptions are now normal for serious solo users.
                  </p>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-5 left-5 max-w-xs rounded-2xl bg-[#020818]/85 backdrop-blur-md border border-purple-500/20 px-4 py-3"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    <span
                      className="text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
                    >
                      Local freedom still costs
                    </span>
                  </div>
                  <p
                    className="text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem", lineHeight: "1.6" }}
                  >
                    A premium workstation can replace some cloud dependence, but it adds a large
                    upfront bill of its own.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8 border-b border-white/5 bg-[#040d1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {barrierStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-2xl bg-[#050e24] border border-white/5 px-5 py-4"
            >
              <div
                className="text-cyan-400 mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.6rem" }}
              >
                {stat.value}
              </div>
              <div
                className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
              >
                {stat.label}
              </div>
              <p
                className="text-slate-400"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.76rem", lineHeight: "1.6" }}
              >
                {stat.description}
              </p>
            </motion.div>
          ))}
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
            <Lock className="w-3 h-3" />
            WHAT SLOWS ADOPTION
          </div>
          <h2
            className="text-white mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.5rem", fontWeight: 700 }}
          >
            The barriers stack
          </h2>
          <p
            className="text-slate-400 max-w-3xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
          >
            Most people do not face just one obstacle. They face a chain: a paid plan, a good
            enough device, reliable internet, enough literacy to trust the output, and an
            institution that allows the tool in the first place.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {barriers.map((barrier, index) => {
            const Icon = barrier.icon;
            return (
              <motion.div
                key={barrier.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-[#050e24] border border-white/5 p-6 overflow-hidden relative"
              >
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `radial-gradient(circle at top right, ${barrier.color}18, transparent 45%)`,
                  }}
                />
                <div className="relative">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${barrier.color}20`, border: `1px solid ${barrier.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: barrier.color }} />
                  </div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3
                      className="text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
                    >
                      {barrier.title}
                    </h3>
                    <span
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.78rem", color: barrier.color }}
                    >
                      {barrier.score}/100
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${barrier.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: barrier.color }}
                    />
                  </div>
                  <p
                    className="text-slate-300 mb-4"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.84rem", lineHeight: "1.65" }}
                  >
                    {barrier.description}
                  </p>
                  <p
                    className="text-slate-500"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", lineHeight: "1.6" }}
                  >
                    {barrier.impact}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-[#040d1f] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
              >
                <DollarSign className="w-3 h-3" />
                PERSONAL FINANCE
              </div>
              <h2
                className="text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.35rem", fontWeight: 700 }}
              >
                Premium access is now a recurring budget decision
              </h2>
              <p
                className="text-slate-400 mb-6 max-w-2xl"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.98rem", lineHeight: "1.75" }}
              >
                On paper, AI looks cheap because the first paid tier often starts around twenty
                dollars. In practice, the strongest solo workflows increasingly sit in the
                hundred-dollar range once a user wants higher limits, better coding tools, or access
                to more than one model family.
              </p>
              <div className="space-y-4">
                {accessPlans.map((plan, index) => (
                  <motion.div
                    key={plan.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="rounded-2xl bg-[#050e24] border border-white/5 p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                      <div>
                        <h3
                          className="text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
                        >
                          {plan.title}
                        </h3>
                        <p
                          className="text-slate-500"
                          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", lineHeight: "1.6" }}
                        >
                          {plan.audience}
                        </p>
                      </div>
                      <div
                        className="shrink-0"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: plan.color }}
                      >
                        {plan.monthly}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {plan.items.map((item) => (
                        <div
                          key={item}
                          className="rounded-xl bg-white/3 border border-white/5 px-3 py-2 text-slate-300"
                          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", lineHeight: "1.55" }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
              <p
                className="text-slate-500 mt-4"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", lineHeight: "1.6" }}
              >
                These are representative public list prices and examples, not a complete market
                basket. The core point is that “serious” access now often behaves like another
                software subscription line item, not a casual free utility.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-[28px] overflow-hidden border border-white/10 min-h-[560px] bg-[#050e24]">
                <div className="absolute inset-0">
                  <Image
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                    alt="Laptop and desk setup representing premium AI subscriptions and digital work"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-[#020818] via-[#020818]/80 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 space-y-3">
                  {[
                    { label: "ChatGPT Plus / Claude Pro / Google AI Pro", value: "~$20/mo entry point", color: "#00e5ff" },
                    { label: "ChatGPT Pro or Claude Max", value: "$100-$200/mo premium", color: "#7b2fff" },
                    { label: "Multi-model daily use", value: "Compounds fast", color: "#06d6a0" },
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="rounded-2xl bg-[#020818]/86 backdrop-blur-md border border-white/10 px-4 py-3"
                    >
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: item.color }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.05rem", fontWeight: 700 }}
                      >
                        {item.value}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative rounded-[28px] overflow-hidden min-h-[520px] border border-white/10 bg-[#050e24]"
          >
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                alt="High-end computer hardware used for local AI workloads"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-[#020818] via-[#020818]/70 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 rounded-2xl bg-[#020818]/86 backdrop-blur-md border border-white/10 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span
                  className="text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem" }}
                >
                  Local AI is real, but rarely cheap
                </span>
              </div>
              <p
                className="text-slate-400"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: "1.6" }}
              >
                A flagship GPU may launch around the two-thousand-dollar mark, and complete
                workstations move higher once memory, storage, power, cooling, and the rest of the
                system are included.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Cpu className="w-3 h-3" />
              LOCAL INFERENCE
            </div>
            <h2
              className="text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.35rem", fontWeight: 700 }}
            >
              Running models locally shifts the cost, it does not erase it
            </h2>
            <p
              className="text-slate-400 mb-6"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.98rem", lineHeight: "1.75" }}
            >
              Local AI unlocks privacy, offline use, and greater control. But strong local
              performance usually requires moving from a normal laptop to a purpose-built machine.
              That makes local adoption feel less like downloading software and more like buying a
              serious workstation.
            </p>

            <div className="space-y-4 mb-6">
              {localTiers.map((tier, index) => (
                <motion.div
                  key={tier.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-2xl bg-[#050e24] border border-white/5 p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <h3
                      className="text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
                    >
                      {tier.title}
                    </h3>
                    <span
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: tier.color }}
                    >
                      {tier.budget}
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tier.capability}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: tier.color }}
                    />
                  </div>
                  <p
                    className="text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.65" }}
                  >
                    {tier.notes}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                "VRAM limits decide what you can run comfortably.",
                "Electricity, thermals, and noise are part of the bill too.",
                "Fast local inference still does not equal cloud frontier scale.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/5 bg-white/3 px-4 py-3 text-slate-300"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", lineHeight: "1.6" }}
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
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
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Users className="w-3 h-3" />
              WHAT IMPROVES ACCESS
            </div>
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.3rem", fontWeight: 700 }}
            >
              The gap can narrow
            </h2>
            <p
              className="text-slate-400 max-w-3xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              Adoption accelerates when capability gets cheaper, interfaces get simpler, and
              communities share the infrastructure instead of asking every individual to buy their
              own way in.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {unlocks.map((item, index) => {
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
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.color}20`, border: `1px solid ${item.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <h3
                    className="text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.65" }}
                  >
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

      <section className="py-16 bg-linear-to-r from-[#040d1f] via-[#0a1628] to-[#040d1f] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2rem", fontWeight: 700 }}
            >
              Adoption is not only about innovation. It is about affordability.
            </h2>
            <p
              className="text-slate-400 mb-8 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              The next wave of AI diffusion will be shaped as much by pricing, compute access, and
              trust as by raw model quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/trends"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/20"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                See Global Trends
              </Link>
              <Link
                href="/regions"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Compare Regions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
