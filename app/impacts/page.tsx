"use client";

import { motion } from "motion/react";
import {
  Heart,
  Factory,
  GraduationCap,
  Car,
  Leaf,
  Shield,
  DollarSign,
  Cpu,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import { SourcesCitation } from "@/components/SourcesCitation";

const impactSectors = [
  {
    icon: Heart,
    title: "Healthcare",
    color: "#ff006e",
    stats: [
      { label: "Diagnostic Accuracy", value: "94%" },
      { label: "Cost Reduction", value: "31%" },
      { label: "Countries Deployed", value: "60+" },
    ],
    description:
      "95% of healthcare executives expect generative AI to transform the industry (Bain 2026), yet only 30% of proof-of-concept projects reach production. Worklytics benchmarks show healthcare daily AI usage at 28%.",
    positives: [
      "Early cancer detection saves millions of lives",
      "Drug discovery timelines cut by 60%",
      "Remote diagnostics reaches underserved regions",
      "AI-assisted surgery reduces complications by 21%",
    ],
    challenges: ["Data privacy and patient consent", "Regulatory approval timelines", "Algorithmic bias in diagnostics"],
    image: "https://images.unsplash.com/photo-1768323286301-6fd85d28f47b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHJvYm90aWNzJTIwaGVhbHRoY2FyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc1NDQyOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    color: "#00e5ff",
    stats: [
      { label: "Defect Reduction", value: "45%" },
      { label: "Efficiency Gain", value: "38%" },
      { label: "Smart Factories", value: "8,000+" },
    ],
    description:
      "77% of manufacturers adopted AI in 2024, up from 70% in 2023 (GPTZero). 93% view AI as key to growth. AI is used primarily in production (31%), inventory management (28%), and customer service (28%).",
    positives: [
      "Predictive maintenance cuts downtime by 55%",
      "Quality control improved with AI vision systems",
      "Supply chain optimization saves $2.3B globally",
      "Reduced workplace injuries through automation",
    ],
    challenges: ["Workforce displacement concerns", "High implementation costs", "Cybersecurity vulnerabilities"],
    image: "https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBkYXRhJTIwc2NpZW5jZSUyMHJlc2VhcmNofGVufDF8fHx8MTc3NTQ0Mjk2NXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: DollarSign,
    title: "Finance",
    color: "#7b2fff",
    stats: [
      { label: "Fraud Prevented", value: "$32B" },
      { label: "Assets Managed", value: "$4.6T" },
      { label: "Unbanked Served", value: "1.4B" },
    ],
    description:
      "Financial services is one of the strongest workplace AI adopters: Worklytics benchmarks show 45% daily AI usage and another 28% weekly usage. Customer service and IT operations remain leading enterprise deployment areas (Deloitte 2026).",
    positives: [
      "Real-time fraud detection at unprecedented scale",
      "Financial inclusion for unbanked populations",
      "Personalized wealth management for all income levels",
      "Instant credit decisions transforming lending",
    ],
    challenges: ["Algorithmic trading instability risks", "Regulatory compliance complexity", "Concentration of AI power in few firms"],
    image: "https://images.unsplash.com/photo-1738003667850-a2fb736e31b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGZpbmFuY2UlMjBiYW5raW5nJTIwZmludGVjaCUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc1NDQyOTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: GraduationCap,
    title: "Education",
    color: "#06d6a0",
    stats: [
      { label: "Students Reached", value: "800M" },
      { label: "Outcome Improvement", value: "43%" },
      { label: "Countries Active", value: "120+" },
    ],
    description:
      "57% of institutions name AI a strategic priority in 2025, up from 49% (GPTZero). Worklytics benchmarks show education AI adoption at 30% overall, with leaders focused on grading, content creation, and research workflows.",
    positives: [
      "Personalized learning paths for every student",
      "AI tutors available 24/7 in 100+ languages",
      "Bridging the teacher shortage in developing nations",
      "Accessibility tools transforming special education",
    ],
    challenges: ["Digital divide and device access", "Teacher retraining requirements", "Data privacy for minors"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB0ZWNobm9sb2d5JTIwQUklMjBsZWFybmluZyUyMGZ1dHVyZXxlbnwxfHx8fDE3NzU0NDI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Car,
    title: "Transportation",
    color: "#fb5607",
    stats: [
      { label: "Autonomous Vehicles", value: "800K+" },
      { label: "Market Value 2030", value: "$556B" },
      { label: "Fatalities Prevented", value: "1.3M/yr" },
    ],
    description:
      "Self-driving technology, AI traffic management, and intelligent logistics are converging to create the most significant transformation in transportation since the combustion engine.",
    positives: [
      "Dramatic reduction in road fatality potential",
      "Optimized urban traffic flow reduces emissions",
      "Autonomous freight transforms logistics costs",
      "Mobility as a service expanding access",
    ],
    challenges: ["Regulatory frameworks lagging behind tech", "Liability and insurance questions", "Public trust and acceptance"],
    image: "https://images.unsplash.com/photo-1650699060603-5636741760d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbm9tb3VzJTIwdmVoaWNsZSUyMHNlbGYlMjBkcml2aW5nJTIwY2FyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzU0NDI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Leaf,
    title: "Climate & Environment",
    color: "#48cae4",
    stats: [
      { label: "Energy Savings", value: "15\u201340%" },
      { label: "Emissions Modeled", value: "100%" },
      { label: "Species Monitored", value: "50K+" },
    ],
    description:
      "AI is becoming a critical weapon in humanity\u2019s fight against climate change, optimizing energy grids, accelerating climate modeling, and enabling precision conservation.",
    positives: [
      "Power grid optimization reduces renewable waste",
      "AI climate models improve prediction accuracy 5x",
      "Precision agriculture reduces water use by 30%",
      "Ocean plastic detection via satellite AI",
    ],
    challenges: ["AI\u2019s own growing energy footprint", "Data availability in developing nations", "International coordination barriers"],
    image: "https://images.unsplash.com/photo-1759978200438-38971e248641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjBkaWdpdGFsJTIwbmV0d29yayUyMGNvbm5lY3Rpdml0eSUyMHdvcmxkfGVufDF8fHx8MTc3NTQ0Mjk3MHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

// Ethics data grounded in EU AI Act, OECD AI Policy Observatory, and NIST frameworks
const ethicsPoints = [
  { icon: Shield, title: "EU AI Act", description: "The world's first comprehensive AI law (Regulation 2024/1689) became fully enforceable August 2026. Uses risk-based classification with penalties up to €35M or 7% of global turnover.", color: "#7b2fff" },
  { icon: Cpu, title: "1,000+ AI Policies", description: "The OECD AI Policy Observatory tracks over 1,000 AI policy initiatives across 69 countries. Global regulation is shifting from soft-law guidelines to legally binding frameworks.", color: "#ff006e" },
  { icon: CheckCircle, title: "Global Frameworks", description: "The US NIST AI Risk Management Framework, Singapore's governance framework for agentic AI, China's algorithmic regulations, and Japan's AI safety institutes represent diverse regulatory approaches.", color: "#06d6a0" },
  { icon: AlertTriangle, title: "AI Safety & Alignment", description: "Systemic risk AI models face mandatory adversarial testing, incident reporting, cybersecurity assessments, and energy consumption reporting under the EU AI Act.", color: "#fb5607" },
];

export default function ImpactsPage() {
  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16">
      <div className="bg-linear-to-b from-[#040d1f] to-[#020818] border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Leaf className="w-3 h-3" />
              SOCIETAL & ECONOMIC IMPACTS
            </div>
            <h1
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3rem", fontWeight: 700 }}
            >
              AI&apos;s Global Impact
            </h1>
            <p
              className="text-slate-400 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              From healthcare and finance to climate change and education, AI is reshaping every
              dimension of human society. Explore the profound opportunities and challenges ahead.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {impactSectors.map((sector, i) => {
          const Icon = sector.icon;
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}
            >
              <div className={`relative rounded-2xl overflow-hidden h-64 lg:h-80 ${!isEven ? "lg:order-last" : ""}`}>
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(135deg, ${sector.color}40, transparent 60%)` }}
                />
                <div className="absolute bottom-4 left-4 flex gap-3">
                  {sector.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-[#020818]/80 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10"
                    >
                      <div
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem", color: sector.color, fontWeight: 700 }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={!isEven ? "lg:order-first" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${sector.color}20`, border: `1px solid ${sector.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: sector.color }} />
                  </div>
                  <h2
                    className="text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.6rem", fontWeight: 700 }}
                  >
                    AI in {sector.title}
                  </h2>
                </div>
                <p
                  className="text-slate-300 mb-5"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.7" }}
                >
                  {sector.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p
                      className="mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", color: "#06d6a0", letterSpacing: "0.1em" }}
                    >
                      OPPORTUNITIES
                    </p>
                    <ul className="space-y-1.5">
                      {sector.positives.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                          <span className="text-slate-300" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
                            {p}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p
                      className="mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", color: "#ff006e", letterSpacing: "0.1em" }}
                    >
                      CHALLENGES
                    </p>
                    <ul className="space-y-1.5">
                      {sector.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-orange-400 mt-0.5 shrink-0" />
                          <span className="text-slate-300" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
                            {c}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-8"
        >
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Shield className="w-3 h-3" />
              AI ETHICS & GOVERNANCE
            </div>
            <h2
              className="text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2rem", fontWeight: 700 }}
            >
              Navigating the AI Ethics Landscape
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ethicsPoints.map((point, i) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-[#050e24] border border-white/5"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${point.color}20`, border: `1px solid ${point.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: point.color }} />
                  </div>
                  <h3
                    className="text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
                  >
                    {point.title}
                  </h3>
                  <p
                    className="text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: "1.6" }}
                  >
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <SourcesCitation sourceIds={["eu-ai-act", "oecd-ai-policy", "bain-healthcare-ai-2026", "gptzero-industry-2025", "worklytics-ai-benchmarks-2025", "deloitte-state-of-ai-2026", "wef-future-of-jobs-2025"]} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-8"
        >
          <Link
            href="/research"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-linear-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 transition-opacity shadow-lg"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Read Impact Research Papers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
