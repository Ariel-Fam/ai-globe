"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, Clock, Tag, CheckCircle, ArrowRight, Globe } from "lucide-react";
import { researchArticles, sources } from "@/lib/aiData";
import { SourcesCitation } from "@/components/SourcesCitation";

export default function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const article = researchArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="bg-[#020818] min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem" }}>
            Article not found
          </h2>
          <Link href="/research" className="text-cyan-400 hover:text-cyan-300" style={{ fontFamily: "'Inter', sans-serif" }}>
            Back to Research
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = researchArticles
    .filter((a) => a.id !== article.id && a.tags.some((t) => article.tags.includes(t)))
    .slice(0, 3);

  return (
    <div className="bg-[#020818] min-h-screen text-white pt-16">
      <div className="relative h-[50vh] min-h-72 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/40 via-[#020818]/20 to-[#020818]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020818]/50 to-transparent" />

        <div className="absolute top-20 left-4 sm:left-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-all text-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="px-2.5 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
            >
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{article.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{article.readTime}</span>
            </div>
          </div>

          <h1
            className="text-white mb-3"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
              fontWeight: 700,
              lineHeight: "1.2",
            }}
          >
            {article.title}
          </h1>

          <p
            className="text-slate-300 mb-8 pb-8 border-b border-white/10"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", lineHeight: "1.6" }}
          >
            {article.subtitle}
          </p>

          <section className="mb-10">
            <h2
              className="text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
            >
              Overview
            </h2>
            <p
              className="text-slate-300"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", lineHeight: "1.8" }}
            >
              {article.overview}
            </p>
          </section>

          <section className="mb-10">
            <h2
              className="text-white mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
            >
              Key Findings
            </h2>
            <div className="space-y-3">
              {article.keyFindings.map((finding, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#050e24] border border-white/5"
                >
                  <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p
                    className="text-slate-300"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.5" }}
                  >
                    {finding}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-purple-400" />
              <h2
                className="text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
              >
                Regional Insights
              </h2>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
              <p
                className="text-slate-300"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: "1.8" }}
              >
                {article.regionalInsights}
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2
              className="text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
            >
              Real-world Applications
            </h2>
            <p
              className="text-slate-300"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: "1.8" }}
            >
              {article.applications}
            </p>
          </section>

          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem" }}
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>

          {article.sourceIds && article.sourceIds.length > 0 && (
            <SourcesCitation sourceIds={article.sourceIds} />
          )}

          <div className="pb-10 border-b border-white/10 mt-6" />
        </motion.div>

        {relatedArticles.length > 0 && (
          <div className="pt-10">
            <h2
              className="text-white mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
            >
              Related Research
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((related) => (
                <Link key={related.id} href={`/research/${related.id}`} className="group block">
                  <div className="rounded-xl overflow-hidden bg-[#050e24] border border-white/5 hover:border-cyan-500/20 transition-all duration-300">
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050e24] to-transparent" />
                    </div>
                    <div className="p-4">
                      <span
                        className="text-cyan-400 mb-2 block"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem" }}
                      >
                        {related.category}
                      </span>
                      <h3
                        className="text-white group-hover:text-cyan-400 transition-colors mb-2"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "0.82rem",
                          lineHeight: "1.4",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {related.title}
                      </h3>
                      <div className="flex items-center gap-1 text-cyan-400 text-xs group-hover:gap-1.5 transition-all">
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}>Read</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/research"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-cyan-500/30 text-cyan-400 hover:border-cyan-400/50 text-sm transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                View all research
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
