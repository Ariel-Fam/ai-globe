import Link from "next/link";
import { Cpu, Globe } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#020818] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span
                className="text-white font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                AIGlobe Research
              </span>
            </div>
            <p
              className="text-slate-400 max-w-sm mb-6"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", lineHeight: "1.6" }}
            >
              All data on this platform is statically sourced — not pulled from a live API.
              Figures are drawn from published 2025–2026 reports by Stanford HAI, McKinsey,
              Deloitte, World Economic Forum, WIPO, OECD, and Microsoft AI Economy Institute.
              Data was last refreshed in June 2026.
            </p>
            <div className="flex items-center gap-3">
              <Image src="/softwareLogo.png" alt="AIGlobe" width={100} height={100} />
            </div>
          </div>

          <div>
            <h4
              className="text-white mb-4 text-sm tracking-widest uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "Global Regions", path: "/regions" },
                { label: "AI Trends", path: "/trends" },
                { label: "AI Models", path: "/models" },
                { label: "Economic Impacts", path: "/impacts" },
                { label: "Adoption Barriers", path: "/adoption" },
                { label: "Research Hub", path: "/research" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-white mb-4 text-sm tracking-widest uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Resources
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Stanford AI Index 2026", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report" },
                { label: "McKinsey State of AI", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
                { label: "Deloitte AI Enterprise 2026", url: "https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html" },
                { label: "WEF Future of Jobs 2025", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/" },
                { label: "Microsoft AI Diffusion Q1 2026", url: "https://blogs.microsoft.com/on-the-issues/2026/05/07/the-state-of-global-ai-diffusion-in-2026/" },
              ].map(
                (item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-slate-500 text-xs"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &copy; 2026 AIGlobe Research Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            <Globe className="w-3 h-3" />
            <span>Data sources last accessed: June 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
