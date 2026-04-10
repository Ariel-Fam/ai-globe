"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { sources, type Source } from "@/lib/aiData";

export function SourcesCitation({ sourceIds }: { sourceIds?: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const displaySources = sourceIds
    ? sources.filter((s) => sourceIds.includes(s.id))
    : sources;

  if (displaySources.length === 0) return null;

  return (
    <div className="mt-6 rounded-xl bg-[#050e24] border border-white/5 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span
            className="text-slate-300"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem" }}
          >
            Sources & References ({displaySources.length})
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 space-y-3 border-t border-white/5 pt-3">
              {displaySources.map((source, i) => (
                <SourceItem key={source.id} source={source} index={i + 1} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SourceItem({ source, index }: { source: Source; index: number }) {
  return (
    <div className="flex gap-3 group">
      <span
        className="text-cyan-400/60 flex-shrink-0 mt-0.5"
        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem" }}
      >
        [{index}]
      </span>
      <div className="flex-1 min-w-0">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-400 transition-colors"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem" }}
        >
          {source.name}
          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
        </a>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-slate-500"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}
          >
            {source.publisher}
          </span>
          <span className="text-slate-600">&middot;</span>
          <span
            className="text-slate-500"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}
          >
            {source.date}
          </span>
        </div>
        <p
          className="text-slate-500 mt-1"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", lineHeight: "1.5" }}
        >
          {source.description}
        </p>
      </div>
    </div>
  );
}

export function InlineSourceBadge({ sourceId }: { sourceId: string }) {
  const source = sources.find((s) => s.id === sourceId);
  if (!source) return null;

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-colors cursor-pointer"
      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem" }}
      title={`${source.name} — ${source.publisher}`}
    >
      <BookOpen className="w-2.5 h-2.5" />
      {source.publisher}
    </a>
  );
}
