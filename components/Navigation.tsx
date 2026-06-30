"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cpu, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Regions", path: "/regions" },
  { label: "Trends", path: "/trends" },
  { label: "Models", path: "/models" },
  { label: "Adoption", path: "/adoption" },
  { label: "Impacts", path: "/impacts" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#020818]/90 backdrop-blur-xl border-b border-cyan-500/10 shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group shrink-0 min-w-0">
              <div className="justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
                <Image src="/aiGlobe.png" alt="AIGlobe" width={70} height={70} />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span
                  className="text-white font-semibold tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem" }}
                >
                  AIGlobe
                </span>
                <span
                  className="text-cyan-400/70 hidden xl:block"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em" }}
                >
                  RESEARCH PLATFORM
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex flex-1 items-center justify-center px-4 lg:px-6 min-w-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`relative px-3 lg:px-4 py-2 rounded-lg transition-all duration-200 text-sm whitespace-nowrap ${
                      isActive
                        ? "text-cyan-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-cyan-500/10 rounded-lg border border-cyan-500/20"
                        transition={{ type: "spring", duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2 lg:gap-3 shrink-0">
              <Link
                href="/research"
                className="hidden xl:flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg bg-linear-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 text-sm whitespace-nowrap hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-200"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Globe className="w-3.5 h-3.5" />
                View Research
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-all"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#020818]/95 backdrop-blur-xl border-b border-cyan-500/10 lg:hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`px-4 py-3 rounded-lg text-sm transition-all ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/research"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-linear-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 text-sm hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-200"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Globe className="w-3.5 h-3.5" />
                View Research
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
