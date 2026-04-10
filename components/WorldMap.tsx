"use client";

import { useState } from "react";
import { regionData } from "@/lib/aiData";
import { motion, AnimatePresence } from "motion/react";
import { X, Building2, Globe, TrendingUp } from "lucide-react";

function getAdoptionColor(adoption: number): string {
  if (adoption >= 80) return "#00e5ff";
  if (adoption >= 65) return "#7b2fff";
  if (adoption >= 50) return "#4361ee";
  if (adoption >= 35) return "#1e3a8a";
  return "#64748b";
}

function getAdoptionBg(adoption: number): string {
  if (adoption >= 80) return "rgba(0,229,255,0.15)";
  if (adoption >= 65) return "rgba(123,47,255,0.15)";
  if (adoption >= 50) return "rgba(67,97,238,0.15)";
  if (adoption >= 35) return "rgba(30,58,138,0.15)";
  return "rgba(100,116,139,0.1)";
}

interface RegionPanelData {
  name: string;
  adoption: number;
  topIndustry: string;
  description: string;
  color: string;
}

interface WorldMapProps {
  compact?: boolean;
}

const worldLayout = [
  {
    region: "North America",
    gridCol: "col-start-1 col-span-3",
    gridRow: "row-start-1 row-span-2",
    countries: ["840", "124", "484"],
  },
  {
    region: "Europe",
    gridCol: "col-start-4 col-span-4",
    gridRow: "row-start-1 row-span-2",
    countries: ["826", "276", "250", "756", "752", "528", "380", "724", "616"],
  },
  {
    region: "Russia & Central Asia",
    gridCol: "col-start-8 col-span-3",
    gridRow: "row-start-1",
    countries: ["643"],
  },
  {
    region: "East Asia",
    gridCol: "col-start-11 col-span-2",
    gridRow: "row-start-1 row-span-2",
    countries: ["156", "392", "410"],
  },
  {
    region: "Middle East",
    gridCol: "col-start-8 col-span-3",
    gridRow: "row-start-2",
    countries: ["682", "784", "792"],
  },
  {
    region: "South & SE Asia",
    gridCol: "col-start-11 col-span-2",
    gridRow: "row-start-3",
    countries: ["356", "360", "764", "458", "608", "704", "702"],
  },
  {
    region: "Latin America",
    gridCol: "col-start-1 col-span-3",
    gridRow: "row-start-3 row-span-2",
    countries: ["076", "032", "152"],
  },
  {
    region: "Africa",
    gridCol: "col-start-4 col-span-4",
    gridRow: "row-start-3 row-span-2",
    countries: ["818", "566", "404", "710"],
  },
  {
    region: "Oceania",
    gridCol: "col-start-11 col-span-2",
    gridRow: "row-start-4",
    countries: ["036", "554"],
  },
];

export function WorldMap({ compact = false }: WorldMapProps) {
  const [selectedRegion, setSelectedRegion] = useState<RegionPanelData | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const handleCountryClick = (id: string) => {
    const data = regionData[id];
    if (data) {
      setSelectedRegion(
        selectedRegion?.name === data.name ? null : data
      );
    }
  };

  return (
    <div className="relative w-full">
      <div
        className="w-full rounded-2xl overflow-hidden bg-[#040d1f] border border-cyan-500/10 p-4 sm:p-6"
        style={{ minHeight: compact ? 320 : 480 }}
      >
        <div
          className="grid gap-1.5 h-full"
          style={{
            gridTemplateColumns: "repeat(12, 1fr)",
            gridTemplateRows: compact ? "repeat(4, 1fr)" : "repeat(4, minmax(80px, 1fr))",
            minHeight: compact ? 280 : 420,
          }}
        >
          {worldLayout.map((block) => {
            const blockCountries = block.countries
              .map((id) => ({ id, ...regionData[id] }))
              .filter((c) => c.name);
            const avgAdoption =
              blockCountries.length > 0
                ? Math.round(
                    blockCountries.reduce((sum, c) => sum + c.adoption, 0) /
                      blockCountries.length
                  )
                : 0;

            return (
              <div
                key={block.region}
                className={`${block.gridCol} ${block.gridRow} rounded-xl border border-white/5 overflow-hidden`}
                style={{ backgroundColor: getAdoptionBg(avgAdoption) }}
              >
                <div
                  className="px-2 py-1 border-b border-white/5"
                  style={{ backgroundColor: "rgba(2,8,24,0.5)" }}
                >
                  <p
                    className="text-slate-400 truncate"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.55rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {block.region}
                  </p>
                </div>

                <div className="p-1 flex flex-wrap gap-1 content-start">
                  {blockCountries.map((country) => {
                    const isSelected = selectedRegion?.name === country.name;
                    const isHovered = hoveredCountry === country.id;
                    return (
                      <motion.button
                        key={country.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleCountryClick(country.id)}
                        onMouseEnter={() => setHoveredCountry(country.id)}
                        onMouseLeave={() => setHoveredCountry(null)}
                        className="relative rounded px-1.5 py-1 cursor-pointer transition-all duration-150 flex flex-col items-center gap-0.5"
                        style={{
                          backgroundColor: isSelected || isHovered
                            ? getAdoptionColor(country.adoption) + "30"
                            : getAdoptionColor(country.adoption) + "18",
                          border: `1px solid ${isSelected ? getAdoptionColor(country.adoption) : isHovered ? getAdoptionColor(country.adoption) + "60" : "rgba(255,255,255,0.05)"}`,
                          minWidth: 40,
                          boxShadow: isSelected
                            ? `0 0 12px ${getAdoptionColor(country.adoption)}40`
                            : "none",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "0.6rem",
                            color: isSelected || isHovered ? getAdoptionColor(country.adoption) : "#94a3b8",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {country.name.split(" ").slice(0, 2).join(" ")}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "0.65rem",
                            fontWeight: 700,
                            color: getAdoptionColor(country.adoption),
                          }}
                        >
                          {country.adoption}%
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-4 left-4 bg-[#020818]/80 backdrop-blur-sm rounded-lg p-2.5 border border-white/10">
          <p
            className="text-slate-400 mb-1.5"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.1em",
            }}
          >
            AI ADOPTION RATE
          </p>
          <div className="flex items-center gap-1.5">
            {[
              { color: "#64748b", label: "<35%" },
              { color: "#1e3a8a", label: "35\u201350%" },
              { color: "#4361ee", label: "50\u201365%" },
              { color: "#7b2fff", label: "65\u201380%" },
              { color: "#00e5ff", label: "80%+" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-0.5">
                <div
                  className="w-5 h-3 rounded-sm"
                  style={{
                    backgroundColor: item.color,
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                />
                <span
                  className="text-slate-500"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.48rem" }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {hoveredCountry && regionData[hoveredCountry] && !selectedRegion && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-4 right-4 bg-[#0a1628]/95 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-3 shadow-2xl shadow-cyan-500/10 w-48"
            >
              <p
                className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
              >
                {regionData[hoveredCountry].name}
              </p>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                    style={{ width: `${regionData[hoveredCountry].adoption}%` }}
                  />
                </div>
                <span
                  className="text-cyan-400"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}
                >
                  {regionData[hoveredCountry].adoption}%
                </span>
              </div>
              <p
                className="text-slate-400"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem" }}
              >
                Top: {regionData[hoveredCountry].topIndustry}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedRegion && !compact && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3 }}
            className="mt-4 bg-[#0a1628]/95 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <h3
                  className="text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
                >
                  {selectedRegion.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRegion(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <p
                  className="text-slate-400 mb-1"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}
                >
                  AI ADOPTION RATE
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedRegion.adoption}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                    />
                  </div>
                  <span
                    className="text-cyan-400"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                    }}
                  >
                    {selectedRegion.adoption}%
                  </span>
                </div>

                <p
                  className="text-slate-300 mt-3"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8rem",
                    lineHeight: "1.6",
                  }}
                >
                  {selectedRegion.description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-3.5 h-3.5 text-purple-400" />
                    <p
                      className="text-purple-300"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
                    >
                      Leading Industry
                    </p>
                  </div>
                  <p
                    className="text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
                  >
                    {selectedRegion.topIndustry}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <p
                      className="text-cyan-300"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
                    >
                      Adoption Tier
                    </p>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.85rem",
                      color: getAdoptionColor(selectedRegion.adoption),
                    }}
                  >
                    {selectedRegion.adoption >= 80
                      ? "World Leader"
                      : selectedRegion.adoption >= 65
                      ? "Advanced"
                      : selectedRegion.adoption >= 50
                      ? "Developing"
                      : selectedRegion.adoption >= 35
                      ? "Emerging"
                      : "Early Stage"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
