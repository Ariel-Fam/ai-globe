"use client";

import { motion } from "motion/react";

interface StatCardProps {
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  delay?: number;
}

export function StatCard({ value, label, description, icon, accentColor, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative p-6 rounded-2xl bg-[#050e24] border border-white/5 hover:border-cyan-500/20 transition-all duration-300 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(circle at top left, ${accentColor}15, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: `${accentColor}20`, border: `1px solid ${accentColor}30` }}
        >
          <div style={{ color: accentColor }}>{icon}</div>
        </div>

        <div
          className="mb-1"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "2rem",
            color: accentColor,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {value}
        </div>
        <div
          className="text-white mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem" }}
        >
          {label}
        </div>
        <div
          className="text-slate-400"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: "1.5" }}
        >
          {description}
        </div>
      </div>
    </motion.div>
  );
}
