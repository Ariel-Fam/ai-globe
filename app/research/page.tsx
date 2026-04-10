"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Search, ArrowRight, Tag, Clock, Calendar } from "lucide-react";
import { researchArticles } from "@/lib/aiData";

const allTags = ["All", "Global", "Healthcare", "Finance", "Urban Tech", "Education", "Transportation", "Statistics", "FinTech"];

export default function ResearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [featured, ...rest] = researchArticles;

  const filtered = researchArticles.filter((a) => {
    const matchSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTag = activeTag === "All" || a.tags.includes(activeTag) || a.category === activeTag;
    return matchSearch && matchTag;
  });

  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16">
      <div className="bg-gradient-to-b from-[#040d1f] to-[#020818] border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
            >
              <BookOpen className="w-3 h-3" />
              RESEARCH HUB
            </div>
            <h1
              className="text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "3rem", fontWeight: 700 }}
            >
              AI Research Library
            </h1>
            <p
              className="text-slate-400 max-w-2xl mb-8"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.7" }}
            >
              Peer-reviewed insights, case studies, and longitudinal analyses on the global AI
              adoption landscape. Updated quarterly with data from 150+ partner research institutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search research articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500/30 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                activeTag === tag
                  ? "bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                  : "bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20"
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.78rem" }}
            >
              {tag !== "All" && <Tag className="w-3 h-3" />}
              {tag}
            </button>
          ))}
        </div>

        {activeTag === "All" && !searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <Link href={`/research/${featured.id}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/20 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050e24] hidden lg:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050e24] via-transparent lg:hidden" />
                  </div>
                  <div className="p-8 bg-[#050e24] flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="px-2 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem" }}
                      >
                        FEATURED
                      </span>
                      <span
                        className="px-2 py-1 rounded-md bg-white/5 text-slate-400"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem" }}
                      >
                        {featured.category}
                      </span>
                    </div>
                    <h2
                      className="text-white mb-3 group-hover:text-cyan-400 transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700, lineHeight: "1.3" }}
                    >
                      {featured.title}
                    </h2>
                    <p
                      className="text-slate-400 mb-6"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.6" }}
                    >
                      {featured.overview}
                    </p>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{featured.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{featured.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-3 transition-all">
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}>
                        Read full article
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered
            .filter((a) => activeTag !== "All" || searchQuery || a.id !== featured.id)
            .map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/research/${article.id}`} className="group block h-full">
                  <div className="rounded-2xl overflow-hidden bg-[#050e24] border border-white/5 hover:border-cyan-500/20 transition-all duration-300 flex flex-col h-full">
                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050e24] via-[#050e24]/20 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span
                          className="px-2 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/10 text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem" }}
                        >
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3 h-3" />
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Clock className="w-3 h-3" />
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>{article.readTime}</span>
                        </div>
                      </div>
                      <h3
                        className="text-white mb-2 group-hover:text-cyan-400 transition-colors flex-1"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "0.95rem",
                          lineHeight: "1.4",
                        }}
                      >
                        {article.title}
                      </h3>
                      <p
                        className="text-slate-400 mb-4"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.78rem",
                          lineHeight: "1.5",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {article.overview}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {article.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-white/5 text-slate-500 border border-white/5"
                            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-cyan-400 text-sm group-hover:gap-2 transition-all mt-auto">
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.78rem" }}>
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

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>
              No articles found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
