"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Globe, Search, ChevronRight, Users, TrendingUp } from "lucide-react";
import Image from "next/image";
import { WorldMap } from "@/components/WorldMap";
import { regionData } from "@/lib/aiData";
import { SourcesCitation } from "@/components/SourcesCitation";

// Regional data grounded in research
// Sources: Stanford AI Index 2025, McKinsey State of AI 2025, Microsoft AI Diffusion H2 2025
const regions = [
  {
    name: "East Asia & Pacific",
    color: "#ff006e",
    countries: ["China", "Japan", "South Korea", "Singapore", "Australia"],
    avgAdoption: 61,
    description: "China dominates global AI patents with 25,177 filings — over 70% of global applications (WIPO 2025). Singapore leads population-level AI usage at 60.9% (Microsoft).",
    highlights: ["25,177 AI patents filed by China (WIPO)", "Singapore: 60.9% population AI usage (#2 globally)", "South Korea surged 7 spots to #18 in H2 2025"],
  },
  {
    name: "North America",
    color: "#00e5ff",
    countries: ["United States", "Canada", "Mexico"],
    avgAdoption: 60,
    description: "The US dominates AI private investment at $109.1B in 2024 — nearly 12x China's $9.3B (Stanford AI Index). Yet ranks only #24 globally in population AI usage at 28.3% (Microsoft).",
    highlights: ["$109.1B US AI investment in 2024 (Stanford)", "US ranks #24 in population AI usage (Microsoft)", "GenAI investment exceeds China + EU combined by $25.4B"],
  },
  {
    name: "Western Europe",
    color: "#7b2fff",
    countries: ["United Kingdom", "Germany", "France", "Switzerland", "Sweden"],
    avgAdoption: 50,
    description: "Home to the world's first comprehensive AI law — the EU AI Act (2024). The UK attracted $4.5B in AI private investment, third globally (Stanford AI Index).",
    highlights: ["EU AI Act: world's first comprehensive AI law", "UK: $4.5B AI investment, #3 globally (Stanford)", "Germany: 436 AI patents filed (WIPO)"],
  },
  {
    name: "Middle East",
    color: "#f72585",
    countries: ["UAE", "Saudi Arabia"],
    avgAdoption: 55,
    description: "The UAE leads the world with 64% of its working-age population using AI tools (Microsoft). Saudi Vision 2030 is driving massive sovereign AI investment.",
    highlights: ["UAE: 64% population AI usage, #1 globally (Microsoft)", "World's first AI Minister (UAE, 2017)", "Saudi Arabia: sovereign AI funds for energy & smart cities"],
  },
  {
    name: "South & Southeast Asia",
    color: "#ffaa00",
    countries: ["India", "Indonesia", "Malaysia", "Thailand", "Vietnam"],
    avgAdoption: 34,
    description: "India quadrupled AI patent filings over five years (WIPO). Mobile-first AI solutions are leapfrogging traditional infrastructure, especially in fintech.",
    highlights: ["India quadrupled AI patent filings in 5 years (WIPO)", "14.1% population AI usage in Global South (Microsoft)", "Mobile-first AI drives fintech inclusion"],
  },
  {
    name: "Latin America",
    color: "#06d6a0",
    countries: ["Brazil", "Argentina", "Chile"],
    avgAdoption: 35,
    description: "Brazil leads the region in AI research and enterprise adoption. Open-source AI models like DeepSeek are reducing adoption barriers across the continent.",
    highlights: ["Brazil: 41% enterprise adoption (Deloitte)", "Fintech AI drives financial inclusion", "Open-source AI reducing barriers (Microsoft)"],
  },
  {
    name: "Africa",
    color: "#48cae4",
    countries: ["South Africa", "Nigeria", "Kenya", "Egypt"],
    avgAdoption: 24,
    description: "Despite the lowest overall adoption, Africa shows the fastest growth. DeepSeek's open-source platform gained significant traction by removing financial barriers (Microsoft AI Diffusion).",
    highlights: ["Fastest adoption growth rate globally", "DeepSeek gaining traction across Africa (Microsoft)", "Mobile fintech AI serving the unbanked"],
  },
];

// Population-level AI usage (% of working-age population using generative AI tools)
// Source: Microsoft AI Economy Institute — Global AI Adoption in 2025 (H2 2025 data)
// Exact figures from the published AI Diffusion Data Source table
const populationUsageData = [
  { country: "UAE", usage: 64.0, change: 4.5, rank: 1 },
  { country: "Singapore", usage: 60.9, change: 2.3, rank: 2 },
  { country: "Norway", usage: 46.4, change: 1.1, rank: 3 },
  { country: "Ireland", usage: 44.6, change: 2.9, rank: 4 },
  { country: "France", usage: 44.0, change: 3.1, rank: 5 },
  { country: "Spain", usage: 41.8, change: 2.1, rank: 6 },
  { country: "New Zealand", usage: 40.5, change: 2.9, rank: 7 },
  { country: "Netherlands", usage: 38.9, change: 2.6, rank: 8 },
  { country: "United Kingdom", usage: 38.9, change: 2.5, rank: 9 },
  { country: "Australia", usage: 36.9, change: 2.4, rank: 11 },
  { country: "Canada", usage: 35.0, change: 1.5, rank: 14 },
  { country: "South Korea", usage: 30.7, change: 4.8, rank: 18 },
  { country: "United States", usage: 28.3, change: 2.1, rank: 24 },
  { country: "Japan", usage: 19.1, change: 2.4, rank: 52 },
  { country: "Brazil", usage: 17.1, change: 1.5, rank: 58 },
  { country: "China", usage: 16.3, change: 0.9, rank: 61 },
  { country: "India", usage: 15.7, change: 1.4, rank: 63 },
  { country: "Nigeria", usage: 9.3, change: 0.6, rank: 96 },
  { country: "Kenya", usage: 8.1, change: 0.3, rank: 108 },
  { country: "Bangladesh", usage: 7.1, change: 0.6, rank: 119 },
];

function getPopUsageColor(usage: number): string {
  if (usage >= 50) return "#00e5ff";
  if (usage >= 35) return "#7b2fff";
  if (usage >= 25) return "#4361ee";
  if (usage >= 15) return "#06d6a0";
  return "#fb5607";
}

function getAdoptionColor(adoption: number): string {
  if (adoption >= 80) return "#00e5ff";
  if (adoption >= 65) return "#7b2fff";
  if (adoption >= 50) return "#4361ee";
  if (adoption >= 35) return "#1e3a8a";
  return "#475569";
}

export default function RegionsPage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const countriesList = Object.values(regionData)
    .filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => b.adoption - a.adoption);

  const selected = regions.find((r) => r.name === selectedRegion);

  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16">
      <div className="bg-gradient-to-b from-[#040d1f] to-[#020818] border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <Globe className="w-3 h-3" />
              REGIONAL ANALYSIS
            </div>
            <h1
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3rem", fontWeight: 700 }}
            >
              AI Adoption by Region
            </h1>
            <p
              className="text-slate-400 max-w-2xl"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              Country rankings based on enterprise AI readiness scores from Aiconomy.io, corroborated with
              Microsoft AI Economy Institute population usage data and Stanford AI Index investment metrics.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <WorldMap />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2
          className="text-white mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700 }}
        >
          Regional Overview
        </h2>
        <p
          className="text-slate-400 mb-6 max-w-2xl"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.6" }}
        >
          Each card shows the average enterprise AI adoption rate for a world region, based on
          readiness scores from Aiconomy.io and Microsoft AI Diffusion data. Click a region to
          see key highlights and sourced statistics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
          {regions.map((region, i) => (
            <motion.button
              key={region.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedRegion(selectedRegion === region.name ? null : region.name)}
              className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                selectedRegion === region.name
                  ? "border-cyan-500/40 bg-cyan-500/5"
                  : "border-white/5 bg-[#050e24] hover:border-white/10"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ backgroundColor: region.color }}
                />
                <div
                  className="text-lg"
                  style={{ color: region.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
                >
                  {region.avgAdoption}%
                </div>
              </div>
              <h3
                className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
              >
                {region.name}
              </h3>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${region.avgAdoption}%`, backgroundColor: region.color }}
                />
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {region.countries.slice(0, 3).map((c) => (
                  <span
                    key={c}
                    className="px-1.5 py-0.5 rounded bg-white/5 text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem" }}
                  >
                    {c}
                  </span>
                ))}
                {region.countries.length > 3 && (
                  <span
                    className="px-1.5 py-0.5 rounded bg-white/5 text-slate-500"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem" }}
                  >
                    +{region.countries.length - 3}
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-12 p-6 rounded-2xl bg-[#050e24] border border-white/10"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-16 rounded-full" style={{ backgroundColor: selected.color }} />
              <div>
                <h3
                  className="text-white mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700 }}
                >
                  {selected.name}
                </h3>
                <p
                  className="text-slate-400"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.6" }}
                >
                  {selected.description}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {selected.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5"
                >
                  <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: selected.color }} />
                  <span
                    className="text-slate-300"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}
                  >
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 p-6 rounded-2xl bg-[#050e24] border border-white/5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-purple-400" />
            <h2
              className="text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.3rem", fontWeight: 700 }}
            >
              Population AI Usage by Country
            </h2>
          </div>
          <p
            className="text-slate-400 mb-6 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", lineHeight: "1.6" }}
          >
            Percentage of working-age population using generative AI tools in everyday life.
            Globally, roughly 1 in 6 people (16.3%) use gen AI — with a stark divide between
            the Global North (24.7%) and Global South (14.1%).
          </p>

          <div className="mb-8 rounded-xl overflow-hidden border border-white/10">
            <a
              href="https://www.microsoft.com/en-us/corporate-responsibility/topics/ai-economy-institute/reports/global-ai-adoption-2025/"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-3">
                <Image
                  src="/aidifusion.webp"
                  alt="AI Diffusion by Economy H2 2025 — World map showing AI user share by country (Microsoft AI Economy Institute)"
                  width={1200}
                  height={600}
                  className="w-full h-auto group-hover:opacity-90 transition-opacity"
                />
              </div>
              <div className="bg-[#050e24] px-4 py-3">
                <p
                  className="text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
                >
                  AI Diffusion by Economy, H2 2025
                </p>
                <p
                  className="text-slate-400"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}
                >
                  Source: Microsoft AI Economy Institute — Global AI Adoption in 2025. Click to view the full report.
                </p>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {populationUsageData.map((item, i) => (
              <motion.div
                key={item.country}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3"
              >
                <span
                  className="text-slate-500 w-6 text-right shrink-0"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
                >
                  #{item.rank}
                </span>
                <span
                  className="text-slate-200 w-28 shrink-0 truncate"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}
                >
                  {item.country}
                </span>
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(item.usage / 70) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.03 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: getPopUsageColor(item.usage) }}
                  />
                </div>
                <span
                  className="w-12 text-right shrink-0"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: getPopUsageColor(item.usage),
                  }}
                >
                  {item.usage}%
                </span>
                <span
                  className="w-12 text-right shrink-0 flex items-center justify-end gap-0.5"
                >
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span
                    className="text-green-400"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
                  >
                    +{item.change}
                  </span>
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
            <div className="flex flex-wrap items-center gap-4">
              {[
                { label: "Global North avg", value: "24.7%", color: "#4361ee" },
                { label: "Global South avg", value: "14.1%", color: "#fb5607" },
                { label: "Global avg", value: "16.3%", color: "#64748b" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
                  <span
                    className="text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}
                  >
                    {stat.label}:
                  </span>
                  <span
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", color: stat.color, fontWeight: 600 }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
            <a
              href="https://www.microsoft.com/en-us/corporate-responsibility/topics/ai-economy-institute/reports/global-ai-adoption-2025/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400/60 hover:text-cyan-400 transition-colors"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}
            >
              Source: Microsoft AI Economy Institute, H2 2025 →
            </a>
          </div>
        </motion.div>

        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2
              className="text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700 }}
            >
              Country Rankings
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-xl bg-[#050e24] border border-white/10 text-slate-300 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/30 w-64"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/5">
            <div className="bg-[#050e24] px-4 py-3 grid grid-cols-12 gap-4">
              {["Rank", "Country", "Adoption Rate", "Top Industry"].map((h) => (
                <div
                  key={h}
                  className={`text-slate-500 ${h === "Country" ? "col-span-3" : h === "Adoption Rate" ? "col-span-4" : h === "Top Industry" ? "col-span-4" : "col-span-1"}`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", letterSpacing: "0.05em" }}
                >
                  {h}
                </div>
              ))}
            </div>
            <div className="divide-y divide-white/5">
              {countriesList.slice(0, 20).map((country, i) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="bg-[#020818] px-4 py-3 grid grid-cols-12 gap-4 items-center hover:bg-[#050e24] transition-colors"
                >
                  <div
                    className="col-span-1 text-slate-500"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
                  >
                    {i + 1}
                  </div>
                  <div
                    className="col-span-3 text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
                  >
                    {country.name}
                  </div>
                  <div className="col-span-4 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${country.adoption}%`,
                          backgroundColor: getAdoptionColor(country.adoption),
                        }}
                      />
                    </div>
                    <span
                      className="text-sm w-10 text-right"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: getAdoptionColor(country.adoption),
                      }}
                    >
                      {country.adoption}%
                    </span>
                  </div>
                  <div
                    className="col-span-4 text-slate-400"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}
                  >
                    {country.topIndustry}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <SourcesCitation sourceIds={["microsoft-ai-diffusion-2025", "stanford-ai-index-2025", "mckinsey-state-of-ai-2025", "wipo-ip-indicators-2025"]} />
      </div>
    </div>
  );
}
