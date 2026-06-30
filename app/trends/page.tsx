"use client";

import { motion } from "motion/react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { TrendingUp, BarChart3, Activity, Zap } from "lucide-react";
import { growthTrendData, barChartData, investmentData, industryData } from "@/lib/aiData";
import { SourcesCitation } from "@/components/SourcesCitation";

const technologyReadinessData = [
  { subject: "Infrastructure", A: 88, B: 72, fullMark: 100 },
  { subject: "Talent Pool", A: 84, B: 55, fullMark: 100 },
  { subject: "Regulation", A: 70, B: 65, fullMark: 100 },
  { subject: "Investment", A: 92, B: 48, fullMark: 100 },
  { subject: "Adoption", A: 85, B: 44, fullMark: 100 },
  { subject: "Innovation", A: 91, B: 60, fullMark: 100 },
];

// Workforce impact data from WEF Future of Jobs Report 2025
// By 2030: 170M new jobs created, 92M displaced, net gain of 78M
const jobsData = [
  { category: "Created", value: 170, color: "#06d6a0" },
  { category: "Displaced", value: 92, color: "#ff006e" },
  { category: "Net Gain", value: 78, color: "#7b2fff" },
];

export default function TrendsPage() {
  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16">
      <div className="bg-linear-to-b from-[#040d1f] to-[#020818] border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <TrendingUp className="w-3 h-3" />
              AI TRENDS & DATA
            </div>
            <h1
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3rem", fontWeight: 700 }}
            >
              Global AI Trends
            </h1>
            <p
              className="text-slate-400 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              Data drawn from Stanford HAI AI Index, McKinsey & Deloitte enterprise surveys,
              World Economic Forum, WIPO, and IDC spending forecasts.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
                AI Adoption by Region
              </h3>
            </div>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              Adoption rate (%) vs. relative investment index per global region
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barChartData} margin={{ top: 5, right: 10, bottom: 40, left: -15 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  stroke="#1e293b"
                  tick={{ fill: "#64748b", fontSize: 10, fontFamily: "'Inter', sans-serif" }}
                  angle={-35}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  stroke="#1e293b"
                  tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }}
                  tickFormatter={(v) => `${v}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a1628",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: "8px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                  }}
                  formatter={(val: number, name: string) => [`${val}%`, name === "adoption" ? "Adoption" : "Investment Index"]}
                />
                <Bar dataKey="adoption" fill="#00e5ff" radius={[4, 4, 0, 0]} name="adoption" opacity={0.9} />
                <Bar dataKey="investment" fill="#7b2fff" radius={[4, 4, 0, 0]} name="investment" opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2">
              {[{ label: "Adoption %", color: "#00e5ff" }, { label: "Investment Index", color: "#7b2fff" }].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
                  <span className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>
                    {l.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-purple-400" />
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
                Global AI Investment ($B)
              </h3>
            </div>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              Corporate AI investment actuals with IDC AI IT spending forecast context
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={investmentData} margin={{ top: 5, right: 10, bottom: 5, left: -15 }}>
                <defs>
                  <linearGradient id="investGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7b2fff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7b2fff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" stroke="#1e293b" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }} />
                <YAxis stroke="#1e293b" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }} tickFormatter={(v) => `$${v}B`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a1628",
                    border: "1px solid rgba(123,47,255,0.3)",
                    borderRadius: "8px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                  }}
                  formatter={(val: number) => [`$${val}B`, "Investment"]}
                />
                <Area type="monotone" dataKey="value" stroke="#7b2fff" strokeWidth={2} fill="url(#investGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
                Regional Growth Trajectories
              </h3>
            </div>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              AI adoption rate (%) per major world region, 2018\u20132025
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={growthTrendData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" stroke="#1e293b" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }} />
                <YAxis stroke="#1e293b" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a1628",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: "8px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                  }}
                  formatter={(val: number) => [`${val}%`, ""]}
                />
                {[
                  { key: "global", color: "#00e5ff", label: "Global" },
                  { key: "asia", color: "#ff006e", label: "Asia" },
                  { key: "northAmerica", color: "#7b2fff", label: "N. America" },
                  { key: "europe", color: "#06d6a0", label: "Europe" },
                  { key: "africa", color: "#fb5607", label: "Africa" },
                ].map((line) => (
                  <Line
                    key={line.key}
                    type="monotone"
                    dataKey={line.key}
                    stroke={line.color}
                    strokeWidth={2}
                    dot={{ fill: line.color, r: 3 }}
                    activeDot={{ r: 5 }}
                    name={line.label}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-4 mt-3">
              {[
                { label: "Global", color: "#00e5ff" },
                { label: "Asia", color: "#ff006e" },
                { label: "N. America", color: "#7b2fff" },
                { label: "Europe", color: "#06d6a0" },
                { label: "Africa", color: "#fb5607" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-4 h-0.5 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>
                    {l.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <h3 className="text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
              AI Readiness Score
            </h3>
            <p className="text-slate-400 mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              Developed vs. Emerging economies
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={technologyReadinessData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 10, fontFamily: "'Inter', sans-serif" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Developed" dataKey="A" stroke="#00e5ff" fill="#00e5ff" fillOpacity={0.15} />
                <Radar name="Emerging" dataKey="B" stroke="#7b2fff" fill="#7b2fff" fillOpacity={0.15} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a1628",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: "8px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2 justify-center">
              {[{ label: "Developed", color: "#00e5ff" }, { label: "Emerging", color: "#7b2fff" }].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full opacity-60" style={{ backgroundColor: l.color }} />
                  <span className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>
                    {l.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <h3 className="text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
              Industry AI Penetration
            </h3>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              Share of AI deployment across global industries
            </p>
            <div className="flex items-center gap-8">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={industryData} cx="50%" cy="50%" outerRadius={80} paddingAngle={3} dataKey="value">
                    {industryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0a1628",
                      border: "1px solid rgba(0,229,255,0.2)",
                      borderRadius: "8px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.8rem",
                    }}
                    formatter={(val: number) => [`${val}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3 flex-1">
                {industryData.map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
                        {item.name}
                      </span>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: item.color }}>
                        {item.value}%
                      </span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${item.value * 4}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
          >
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-yellow-400" />
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}>
                Workforce Impact (Millions)
              </h3>
            </div>
            <p className="text-slate-400 mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              Jobs projected by 2030 — WEF Future of Jobs Report 2025 (in millions)
            </p>
            <div className="space-y-6">
              {jobsData.map((item) => (
                <div key={item.category}>
                  <div className="flex justify-between mb-2">
                    <span className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem" }}>
                      Jobs {item.category}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "1.2rem",
                        color: item.color,
                        fontWeight: 700,
                      }}
                    >
                      {item.value}M
                    </span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(item.value / 200) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/5">
              <p className="text-slate-400" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: "1.6" }}>
                The WEF projects a net gain of 78M jobs by 2030: 170M created (14% of today&apos;s
                employment) minus 92M displaced (8%). WEF&apos;s June 2026 work also emphasizes
                new human roles around AI work architecture, stewardship, judgment, and upskilling.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Global Patent Filings", value: "3.7M", sub: "total patent apps in 2024, +4.9% YoY (WIPO)", color: "#00e5ff" },
            { label: "China AI Patents", value: "25,177", sub: "70%+ of global AI patents (WIPO)", color: "#7b2fff" },
            { label: "US AI Investment", value: "$286B", sub: "private AI investment in 2025 (Stanford)", color: "#ff006e" },
            { label: "Global AI Investment", value: "$582B", sub: "corporate AI investment in 2025, +129.9% YoY", color: "#06d6a0" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-[#050e24] border border-white/5 text-center"
            >
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.8rem",
                  color: stat.color,
                  fontWeight: 700,
                }}
              >
                {stat.value}
              </div>
              <div className="text-white mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}>
                {stat.label}
              </div>
              <div className="text-slate-500 mt-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>
                {stat.sub}
              </div>
            </div>
          ))}
        </motion.div>

        <SourcesCitation sourceIds={["stanford-ai-index-2025", "mckinsey-state-of-ai-2025", "wef-future-of-jobs-2025", "idc-ai-spending-2026", "wipo-ip-indicators-2025", "linkedin-ai-jobs-2026"]} />
      </div>
    </div>
  );
}
