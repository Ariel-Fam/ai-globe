"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  Globe,
  TrendingUp,
  Brain,
  BarChart3,
  ChevronDown,
  Users,
  DollarSign,
  Activity,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { WorldMap } from "@/components/WorldMap";
import { StatCard } from "@/components/StatCard";
import { industryData, growthTrendData, researchArticles } from "@/lib/aiData";
import { SourcesCitation } from "@/components/SourcesCitation";

export default function Home() {
  return (
    <div className="bg-[#020818] min-h-screen text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("/background.png")`,
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#020818]/60 via-[#020818]/40 to-[#020818]" />

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">

          <Image src="/softwareLogo.png" alt="AIGlobe" width={100} height={100} className="mb-8" />
      

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1.1 }}
          >
            Ai in Our World:
            <br />
            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              A Global Snapshot
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-300 max-w-2xl mx-auto mb-10"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.15rem", lineHeight: "1.7" }}
          >
            Roughly{" "}
            <span className="text-cyan-400 font-semibold">17.8% of the global working-age population</span> now
            uses generative AI tools, while{" "}
            <span className="text-cyan-400 font-semibold">88% of organizations</span> report AI use
            in at least one business function. Explore how artificial intelligence is reshaping economies,
            industries, and lives across every region of the planet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/regions"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
            >
              <Globe className="w-4 h-4" />
              Explore Global Data
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/25 transition-all duration-200"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem" }}
            >
              View Research
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
          >
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em" }}>
              SCROLL TO EXPLORE
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Global Stats Bar */}
      <section className="relative py-6 bg-[#040d1f] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 divide-x divide-white/5">
            {[
              { label: "Org Adoption", value: "88%", sub: "using AI in at least one function (Stanford 2026)" },
              { label: "Global Investment", value: "$582B", sub: "corporate AI investment 2025 (Stanford)" },
              { label: "YoY Growth", value: "130%", sub: "corporate AI investment growth in 2025" },
              { label: "AI Diffusion Leaders", value: "26", sub: "economies above 30% usage (Microsoft Q1 2026)" },
              { label: "Jobs Created", value: "170M", sub: "new roles by 2030 (WEF)" },
              { label: "Market CAGR", value: "31.9%", sub: "AI IT spending CAGR to 2029 (IDC)" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 * i }}
                className="px-4 py-2 text-center"
              >
                <div
                  className="text-cyan-400 mb-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-white mb-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-slate-500"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}
                >
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
          >
            <Globe className="w-3 h-3" />
            INTERACTIVE MAP
          </div>
          <h2
            className="text-white mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.5rem", fontWeight: 700 }}
          >
            Global AI Adoption by Region
          </h2>
          <p
            className="text-slate-400 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
          >
            Click any country to explore AI adoption statistics, leading industries, and regional
            highlights. Color intensity reflects AI integration depth.
          </p>
        </motion.div>

        <WorldMap />

        <div className="mt-6 text-center">
          <Link
            href="/regions"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-cyan-500/30 text-cyan-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-all text-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            View Full Regional Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* AI in Numbers */}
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
              <BarChart3 className="w-3 h-3" />
              DATA VISUALIZATION
            </div>
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.5rem", fontWeight: 700 }}
            >
              AI in Numbers
            </h2>
            <p
              className="text-slate-400 max-w-xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
            >
              Quantifying the global AI revolution across industries, economies, and populations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
            >
              <h3
                className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}
              >
                AI Adoption by Industry
              </h3>
              <p
                className="text-slate-400 mb-6"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}
              >
                Percentage of AI deployment across sectors globally
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <ResponsiveContainer width={200} height={200}>
                  <PieChart>
                    <Pie
                      data={industryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {industryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0a1628",
                        border: "1px solid rgba(0,229,255,0.2)",
                        borderRadius: "8px",
                        color: "#fff",
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.8rem",
                      }}
                      formatter={(val: number) => [`${val}%`, ""]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col gap-2 flex-1">
                  {industryData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span
                        className="text-slate-300 flex-1"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="text-slate-400"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}
                      >
                        {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-[#050e24] border border-white/5"
            >
              <h3
                className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem" }}
              >
                Global Adoption Trends
              </h3>
              <p
                className="text-slate-400 mb-6"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}
              >
                AI adoption rate (%) by region, 2018\u20132024
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={growthTrendData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis
                    dataKey="year"
                    stroke="#334155"
                    tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }}
                  />
                  <YAxis
                    stroke="#334155"
                    tick={{ fill: "#64748b", fontSize: 11, fontFamily: "'Inter', sans-serif" }}
                    tickFormatter={(v) => `${v}%`}
                  />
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
                  <Line type="monotone" dataKey="global" stroke="#00e5ff" strokeWidth={2} dot={false} name="Global" />
                  <Line type="monotone" dataKey="asia" stroke="#7b2fff" strokeWidth={2} dot={false} name="Asia" />
                  <Line type="monotone" dataKey="northAmerica" stroke="#ff006e" strokeWidth={2} dot={false} name="N. America" />
                  <Line type="monotone" dataKey="europe" stroke="#06d6a0" strokeWidth={2} dot={false} name="Europe" />
                  <Line type="monotone" dataKey="africa" stroke="#fb5607" strokeWidth={2} dot={false} name="Africa" />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-3 mt-2">
                {[
                  { label: "Global", color: "#00e5ff" },
                  { label: "Asia", color: "#7b2fff" },
                  { label: "N. America", color: "#ff006e" },
                  { label: "Europe", color: "#06d6a0" },
                  { label: "Africa", color: "#fb5607" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span
                      className="text-slate-400"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <StatCard
              value="$582B"
              label="Global AI Investment"
              description="Total corporate AI investment in 2025, up 129.9% YoY — Stanford AI Index 2026"
              icon={<DollarSign className="w-5 h-5" />}
              accentColor="#00e5ff"
              delay={0}
            />
            <StatCard
              value="17.8%"
              label="Population AI Usage"
              description="Share of global working-age population using generative AI tools — Microsoft Q1 2026"
              icon={<Users className="w-5 h-5" />}
              accentColor="#7b2fff"
              delay={0.1}
            />
            <StatCard
              value="31.9%"
              label="AI Spending CAGR"
              description="AI IT spending annual growth forecast through 2029, reaching $1.3T — IDC"
              icon={<TrendingUp className="w-5 h-5" />}
              accentColor="#ff006e"
              delay={0.2}
            />
            <StatCard
              value="+78M"
              label="Net New Jobs by 2030"
              description="170M created minus 92M displaced by AI and macro trends — WEF 2025"
              icon={<Activity className="w-5 h-5" />}
              accentColor="#06d6a0"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Research Articles */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4"
        >
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Brain className="w-3 h-3" />
              RESEARCH HUB
            </div>
            <h2
              className="text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.2rem", fontWeight: 700 }}
            >
              Latest Research
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            View all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchArticles.slice(0, 3).map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/research/${article.id}`} className="group block">
                <div className="rounded-2xl overflow-hidden bg-[#050e24] border border-white/5 hover:border-cyan-500/20 transition-all duration-300 h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#050e24] via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span
                        className="px-2 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem" }}
                      >
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="text-slate-400"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}
                      >
                        {article.date}
                      </span>
                      <span className="text-slate-600">&middot;</span>
                      <span
                        className="text-slate-400"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}
                      >
                        {article.readTime}
                      </span>
                    </div>
                    <h3
                      className="text-white mb-2 group-hover:text-cyan-400 transition-colors"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "1rem",
                        lineHeight: "1.4",
                      }}
                    >
                      {article.title}
                    </h3>
                    <p
                      className="text-slate-400"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.8rem",
                        lineHeight: "1.5",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {article.overview}
                    </p>
                    <div className="flex items-center gap-1 mt-4 text-cyan-400 text-sm group-hover:gap-2 transition-all">
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}>
                        Read article
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sources & Methodology */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SourcesCitation />
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-linear-to-r from-[#040d1f] via-[#0a1628] to-[#040d1f] border-y border-white/5">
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
              Ready to Explore the AI Revolution?
            </h2>
            <p
              className="text-slate-400 mb-8 max-w-xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}
            >
              Data drawn from Stanford HAI, McKinsey, Deloitte, World Economic Forum, WIPO,
              IDC, and Microsoft AI Economy Institute research spanning global AI diffusion and investment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/trends"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/20"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <TrendingUp className="w-4 h-4" />
                Explore AI Trends
              </Link>
              <Link
                href="/adoption"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                View Adoption Barriers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
