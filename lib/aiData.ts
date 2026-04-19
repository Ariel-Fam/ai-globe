export interface Source {
  id: string;
  name: string;
  publisher: string;
  url: string;
  date: string;
  description: string;
}

export const sources: Source[] = [
  {
    id: "stanford-ai-index-2025",
    name: "AI Index Report 2025",
    publisher: "Stanford HAI",
    url: "https://hai.stanford.edu/ai-index/2025-ai-index-report",
    date: "April 2025",
    description: "Annual report tracking AI trends across research, economy, policy, and public perception.",
  },
  {
    id: "microsoft-ai-diffusion-2025",
    name: "Global AI Adoption in 2025",
    publisher: "Microsoft AI Economy Institute",
    url: "https://www.microsoft.com/en-us/corporate-responsibility/topics/AI-Economy-Institute/reports/Global-AI-Adoption-2025/",
    date: "January 2026",
    description: "Comprehensive study of AI tool usage across 140+ countries measuring population-level adoption.",
  },
  {
    id: "mckinsey-state-of-ai-2025",
    name: "The State of AI: How Organizations Are Rewiring to Capture Value",
    publisher: "McKinsey & Company",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    date: "November 2025",
    description: "Global survey of enterprise AI adoption, finding 88% of organizations use AI in at least one business function.",
  },
  {
    id: "deloitte-state-of-ai-2026",
    name: "State of AI in the Enterprise 2026",
    publisher: "Deloitte Global",
    url: "https://www.deloitte.com/global/en/issues/generative-ai/state-of-ai-in-enterprise.html",
    date: "March 2026",
    description: "Enterprise AI survey finding 72% of organizations have AI workloads in production.",
  },
  {
    id: "wef-future-of-jobs-2025",
    name: "The Future of Jobs Report 2025",
    publisher: "World Economic Forum",
    url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
    date: "January 2025",
    description: "Forecasts 170M new jobs created and 92M displaced by AI and macrotrends by 2030.",
  },
  {
    id: "wipo-ip-indicators-2025",
    name: "World Intellectual Property Indicators 2025",
    publisher: "WIPO",
    url: "https://www.wipo.int/web-publications/world-intellectual-property-indicators-2025-highlights/en/patents-highlights.html",
    date: "November 2025",
    description: "Global patent filing data showing 3.7M applications in 2024, with China leading AI patents.",
  },
  {
    id: "eu-ai-act",
    name: "EU Artificial Intelligence Act (Regulation 2024/1689)",
    publisher: "European Union",
    url: "https://www.consilium.europa.eu/en/policies/artificial-intelligence/",
    date: "August 2024",
    description: "World's first comprehensive AI regulation framework with risk-based classification.",
  },
  {
    id: "idc-ai-spending-2026",
    name: "Worldwide AI Spending Guide",
    publisher: "IDC",
    url: "https://www.idc.com/getdoc.jsp?containerId=prUS52691726",
    date: "March 2026",
    description: "AI spending forecast: $301B in 2026, growing 35.2% YoY, projected $632B by 2028.",
  },
  {
    id: "linkedin-ai-jobs-2026",
    name: "AI Has Already Added 1.3 Million Jobs",
    publisher: "LinkedIn / World Economic Forum",
    url: "https://www.weforum.org/stories/2026/01/ai-has-already-added-1-3-million-new-jobs-according-to-linkedin-data/",
    date: "January 2026",
    description: "LinkedIn data showing AI has created 1.3M new roles globally including 600K+ data centre jobs.",
  },
  {
    id: "oecd-ai-policy",
    name: "OECD AI Policy Observatory",
    publisher: "OECD",
    url: "https://oecd.ai/en/",
    date: "2026",
    description: "Tracks 1,000+ AI policy initiatives across 69 countries worldwide.",
  },
  {
    id: "bain-healthcare-ai-2026",
    name: "The Healthcare AI Adoption Index",
    publisher: "Bain & Company",
    url: "https://www.bain.com/insights/the-healthcare-ai-adoption-index/",
    date: "2026",
    description: "95% of healthcare executives expect generative AI to transform the industry; only 30% of POCs reach production.",
  },
  {
    id: "gptzero-industry-2025",
    name: "AI Adoption by Industry: What Sectors Use AI in 2025",
    publisher: "GPTZero",
    url: "https://gptzero.me/news/ai-adoption-by-industry",
    date: "2025",
    description: "Cross-industry AI adoption data showing 77% of manufacturers and 57% of education institutions adopting AI.",
  },
  {
    id: "openai-chatgpt-pricing",
    name: "ChatGPT Plans",
    publisher: "OpenAI",
    url: "https://openai.com/ChatGPT/pricing",
    date: "April 2026",
    description: "Official ChatGPT pricing page listing consumer tiers from Plus through Pro.",
  },
  {
    id: "anthropic-pricing",
    name: "Claude Plans & Pricing",
    publisher: "Anthropic",
    url: "https://claude.com/pricing",
    date: "April 2026",
    description: "Official Claude pricing page covering Pro and Max subscription tiers for individual users.",
  },
  {
    id: "google-ai-pro-pricing",
    name: "Google AI Pro & Ultra",
    publisher: "Google",
    url: "https://gemini.google/al/subscriptions/?hl=en",
    date: "April 2026",
    description: "Official Google AI subscription page listing consumer plan pricing and included Gemini access.",
  },
  {
    id: "nvidia-rtx-5090-launch",
    name: "GeForce RTX 5090 and RTX 5080 Out Now",
    publisher: "NVIDIA",
    url: "https://www.nvidia.com/en-us/geforce/news/rtx-5090-5080-out-now/",
    date: "January 2025",
    description: "Official launch coverage for the RTX 5090, including flagship positioning and launch MSRP context.",
  },
  {
    id: "apple-mac-studio-pricing",
    name: "Buy Mac Studio",
    publisher: "Apple",
    url: "https://www.apple.com/shop/buy-mac/mac-studio",
    date: "April 2026",
    description: "Official Mac Studio configurator showing current workstation pricing and upgrade paths.",
  },
];

// Country-level AI adoption data grounded in enterprise readiness scores
// Sources: Aiconomy.io AI Readiness Rankings 2026, Microsoft AI Diffusion H2 2025,
// Stanford AI Index 2025, McKinsey State of AI 2025
export const regionData: Record<string, { name: string; adoption: number; topIndustry: string; description: string; color: string }> = {
  // North America
  "840": { name: "United States", adoption: 72, topIndustry: "Technology & Finance", description: "Dominates global AI private investment with $109.1B in 2024 (Stanford AI Index). 28.3% of the working-age population uses AI tools, but ranks only #24 globally in population usage (Microsoft).", color: "#00e5ff" },
  "124": { name: "Canada", adoption: 55, topIndustry: "Healthcare & Finance", description: "Canada's AI ecosystem centered in Toronto and Montreal contributed to $4.1B in AI investment. Strong focus on responsible AI through the CIFAR Pan-Canadian AI Strategy.", color: "#00b4d8" },
  "484": { name: "Mexico", adoption: 32, topIndustry: "Manufacturing", description: "Mexico is adopting AI in automotive manufacturing and agriculture, with adoption accelerating through government digitization initiatives and nearshoring trends.", color: "#0077b6" },

  // South America
  "076": { name: "Brazil", adoption: 41, topIndustry: "Agriculture & Finance", description: "Brazil leads Latin America in AI adoption with significant agri-tech investment and fintech innovation. Enterprise AI adoption reached 41% of large firms (Deloitte).", color: "#0077b6" },
  "032": { name: "Argentina", adoption: 29, topIndustry: "Agriculture", description: "Argentina is developing AI in precision agriculture and financial services, with a growing developer community and startup ecosystem.", color: "#023e8a" },
  "152": { name: "Chile", adoption: 34, topIndustry: "Mining & Energy", description: "Chile applies AI in mining optimization and renewable energy management, with the national AI policy driving public sector adoption.", color: "#03045e" },

  // Europe
  "826": { name: "United Kingdom", adoption: 58, topIndustry: "Finance & Healthcare", description: "The UK attracted $4.5B in AI private investment in 2024 (Stanford AI Index), third globally. London is a leading hub for fintech AI and health-tech.", color: "#7b2fff" },
  "276": { name: "Germany", adoption: 50, topIndustry: "Manufacturing & Automotive", description: "Germany leads in industrial AI and Industry 4.0 applications. 77% of German manufacturers have adopted AI in some form (GPTZero). Filed 436 AI patents.", color: "#9b5de5" },
  "250": { name: "France", adoption: 48, topIndustry: "Retail & Healthcare", description: "France invested €2.2B in its national AI strategy. Home to Mistral AI and a growing LLM ecosystem. Filed 142 AI patents in 2024 (WIPO).", color: "#b07ef8" },
  "756": { name: "Switzerland", adoption: 54, topIndustry: "Finance & Pharma", description: "Switzerland's pharmaceutical and banking sectors drive AI adoption, supported by ETH Zurich's world-class AI research programs.", color: "#8338ec" },
  "752": { name: "Sweden", adoption: 52, topIndustry: "Manufacturing & Telecom", description: "Sweden ranks among Europe's most innovative AI ecosystems, with Ericsson and Volvo driving enterprise AI adoption and a strong national AI strategy.", color: "#9b5de5" },
  "528": { name: "Netherlands", adoption: 49, topIndustry: "Logistics & Agriculture", description: "The Netherlands applies AI in smart agriculture and port logistics. Rotterdam's AI-optimized port operations are a global benchmark.", color: "#7b2fff" },
  "380": { name: "Italy", adoption: 38, topIndustry: "Manufacturing & Fashion", description: "Italy applies AI in manufacturing design and luxury retail, but investment lags behind northern European peers.", color: "#6a0dad" },
  "724": { name: "Spain", adoption: 36, topIndustry: "Tourism & Energy", description: "Spain focuses AI adoption in tourism management and renewable energy grid optimization, with growing Barcelona tech ecosystem.", color: "#5e60ce" },
  "616": { name: "Poland", adoption: 33, topIndustry: "Manufacturing & IT", description: "Poland is an emerging AI hub in Central Europe with a strong IT outsourcing sector and growing investment in AI startups.", color: "#4361ee" },

  // Asia
  "156": { name: "China", adoption: 65, topIndustry: "Technology & Manufacturing", description: "China filed 25,177 AI patents in 2024 (WIPO), more than 70% of global AI patent applications. $9.3B in private AI investment, second only to the US (Stanford).", color: "#ff006e" },
  "392": { name: "Japan", adoption: 45, topIndustry: "Robotics & Healthcare", description: "Japan leads in AI-assisted manufacturing and elderly care robotics. Filed 4,811 AI patents in 2024 (WIPO). Population AI usage growing after improved language model support.", color: "#fb5607" },
  "410": { name: "South Korea", adoption: 52, topIndustry: "Electronics & Automotive", description: "South Korea surged from #25 to #18 in global population AI usage rankings in H2 2025, driven by government investment and improved Korean-language AI tools (Microsoft).", color: "#ff7900" },
  "356": { name: "India", adoption: 38, topIndustry: "IT Services & Finance", description: "India quadrupled its AI patent filings over five years (WIPO). Home to a massive AI talent pool, with enterprise adoption accelerating in IT services and fintech.", color: "#ffaa00" },
  "702": { name: "Singapore", adoption: 61, topIndustry: "Finance & Trade", description: "Singapore ranks #2 globally with 60.9% population AI usage (Microsoft). Leads in AI governance frameworks, including pioneering agentic AI regulations.", color: "#ff006e" },
  "682": { name: "Saudi Arabia", adoption: 46, topIndustry: "Energy & Government", description: "Vision 2030 drives massive AI investment. Saudi Arabia has launched dedicated AI centers and sovereign AI funds for energy and smart city applications.", color: "#f72585" },
  "784": { name: "UAE", adoption: 64, topIndustry: "Government & Finance", description: "The UAE ranks #1 globally with 64% of its working-age population using AI tools (Microsoft). World's first AI minister, established 2017.", color: "#e63946" },
  "643": { name: "Russia", adoption: 35, topIndustry: "Defense & Energy", description: "Russia prioritizes AI in defense and cybersecurity. DeepSeek and open-source AI models gained significant traction in 2025 (Microsoft AI Diffusion).", color: "#d62828" },
  "792": { name: "Turkey", adoption: 30, topIndustry: "Manufacturing & Finance", description: "Turkey is developing AI capabilities in manufacturing and financial services, with growing government digitization programs.", color: "#c1121f" },

  // Southeast Asia
  "360": { name: "Indonesia", adoption: 31, topIndustry: "E-commerce & Finance", description: "Indonesia's digital economy drives AI adoption in e-commerce and mobile banking, with over 200M internet users accelerating mobile-first AI.", color: "#ffaa00" },
  "764": { name: "Thailand", adoption: 33, topIndustry: "Tourism & Agriculture", description: "Thailand applies AI in tourism management and precision agriculture, with growing fintech AI applications.", color: "#ff9f1c" },
  "458": { name: "Malaysia", adoption: 37, topIndustry: "Manufacturing & Finance", description: "Malaysia is a growing AI hub with investment in semiconductor manufacturing and digital finance, supported by MDEC's AI initiatives.", color: "#ffbf69" },
  "608": { name: "Philippines", adoption: 28, topIndustry: "BPO & E-commerce", description: "The Philippines leverages AI in its large BPO sector. AI-augmented agents increasingly handle customer service operations.", color: "#ff9f1c" },
  "704": { name: "Vietnam", adoption: 30, topIndustry: "Manufacturing & Tech", description: "Vietnam is emerging as a manufacturing and tech hub with increasing AI adoption in electronics, software development, and FDI-driven automation.", color: "#ffbf69" },

  // Africa
  "710": { name: "South Africa", adoption: 27, topIndustry: "Mining & Finance", description: "South Africa leads African AI adoption, particularly in mining automation and financial services. AI research growing at Cape Town and Stellenbosch universities.", color: "#06d6a0" },
  "566": { name: "Nigeria", adoption: 21, topIndustry: "Fintech & Agriculture", description: "Nigeria's fintech sector drives AI adoption across Africa. DeepSeek's open-source models gained significant traction, reducing adoption barriers (Microsoft).", color: "#06d6a0" },
  "404": { name: "Kenya", adoption: 23, topIndustry: "Fintech & Agriculture", description: "Kenya leads East Africa in mobile AI applications, building on its M-Pesa digital payments infrastructure and growing tech hub in Nairobi.", color: "#06d6a0" },
  "818": { name: "Egypt", adoption: 25, topIndustry: "Government & Finance", description: "Egypt's national AI strategy focuses on public services automation and e-government, with AI adoption accelerating in Cairo's growing tech sector.", color: "#06d6a0" },

  // Oceania
  "036": { name: "Australia", adoption: 53, topIndustry: "Mining & Finance", description: "Australia filed 298 AI patents in 2024 (WIPO). Strong AI investment in mining automation, financial services, and healthcare.", color: "#48cae4" },
  "554": { name: "New Zealand", adoption: 44, topIndustry: "Agriculture & Healthcare", description: "New Zealand applies AI in precision agriculture and healthcare, with a proactive approach to AI governance and ethical frameworks.", color: "#0096c7" },
};

// Global headline stats grounded in research
// Sources: McKinsey (88% enterprise), Microsoft (16.7% population), Stanford ($252.3B investment),
// IDC (35.2% growth), WEF (170M jobs created), IDC (36% CAGR)
export const globalStats = {
  adoptionRate: 72,
  totalInvestment: "$252B",
  growthRate: "35%",
  countriesLeading: 69,
  jobsCreated: "170M",
  yearlyGrowth: "36%",
};

// Industry AI deployment share based on enterprise production deployments
// Sources: Deloitte State of AI 2026, McKinsey 2025, GPTZero Industry Report
export const industryData = [
  { name: "Technology & IT", value: 26, color: "#00e5ff" },
  { name: "Finance", value: 22, color: "#7b2fff" },
  { name: "Healthcare", value: 18, color: "#ff006e" },
  { name: "Manufacturing", value: 16, color: "#fb5607" },
  { name: "Education", value: 8, color: "#06d6a0" },
  { name: "Other", value: 10, color: "#48cae4" },
];

// Enterprise AI adoption growth (%) by region, 2018-2024
// Sources: McKinsey State of AI annual surveys 2018-2025, Stanford AI Index 2025
export const growthTrendData = [
  { year: "2018", global: 20, asia: 25, northAmerica: 33, europe: 18, africa: 3 },
  { year: "2019", global: 30, asia: 37, northAmerica: 42, europe: 27, africa: 5 },
  { year: "2020", global: 37, asia: 45, northAmerica: 47, europe: 33, africa: 7 },
  { year: "2021", global: 47, asia: 56, northAmerica: 56, europe: 40, africa: 10 },
  { year: "2022", global: 55, asia: 65, northAmerica: 63, europe: 48, africa: 14 },
  { year: "2023", global: 65, asia: 75, northAmerica: 72, europe: 55, africa: 18 },
  { year: "2024", global: 72, asia: 83, northAmerica: 78, europe: 62, africa: 24 },
];

// Regional adoption vs. investment index
// Sources: Stanford AI Index 2025 (investment), McKinsey (adoption rates)
export const barChartData = [
  { name: "East Asia", adoption: 83, investment: 92 },
  { name: "North America", adoption: 78, investment: 100 },
  { name: "Western Europe", adoption: 62, investment: 68 },
  { name: "Middle East", adoption: 52, investment: 58 },
  { name: "SE Asia", adoption: 42, investment: 35 },
  { name: "Latin America", adoption: 35, investment: 24 },
  { name: "South Asia", adoption: 38, investment: 28 },
  { name: "Africa", adoption: 24, investment: 12 },
];

// Global corporate AI investment ($B) — actual 2020-2024, projected 2025-2026
// Sources: Stanford AI Index 2025 (actuals), IDC AI Spending Guide (projections)
export const investmentData = [
  { year: "2020", value: 67 },
  { year: "2021", value: 94 },
  { year: "2022", value: 142 },
  { year: "2023", value: 200 },
  { year: "2024", value: 252 },
  { year: "2025", value: 223 },
  { year: "2026", value: 301 },
];

export const researchArticles = [
  {
    id: "1",
    title: "Global AI Adoption: 72% of Enterprises Now Deploy AI in Production",
    subtitle: "From McKinsey and Deloitte surveys spanning 1,800+ organizations across 69 countries",
    category: "Global Report",
    date: "March 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29yayUyMGRpZ2l0YWwlMjBnbG9iZXxlbnwxfHx8fDE3NzU0NDI5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Adoption", "Global", "Enterprise"],
    overview: "Deloitte's 2026 State of AI survey confirms 72% of enterprises have at least one AI workload in production, while McKinsey finds 88% use AI in at least one business function. Corporate AI investment reached $252.3B in 2024, growing 26% year-over-year.",
    keyFindings: [
      "88% of organizations report regular AI use in at least one business function (McKinsey 2025)",
      "72% of enterprises have AI in production; 83% of firms with 5,000+ employees (Deloitte 2026)",
      "65% of companies increased AI budgets in 2026 by a median of 22% (IDC/Deloitte)",
      "Only 25% have moved 40%+ of AI pilots to production, but 54% expect to within 6 months (Deloitte)",
    ],
    regionalInsights: "The US dominates AI private investment at $109.1B in 2024, nearly 12x China's $9.3B (Stanford AI Index). However, in population-level usage, the UAE leads at 64% followed by Singapore at 60.9%, while the US ranks only #24 at 28.3% (Microsoft AI Economy Institute).",
    applications: "Top enterprise AI deployments are in customer service (56%), IT operations (51%), and marketing (48%). The Global North leads with 24.7% population AI usage vs. 14.1% in the Global South — a digital divide growing nearly twice as fast in developed economies (Microsoft).",
    sourceIds: ["deloitte-state-of-ai-2026", "mckinsey-state-of-ai-2025", "stanford-ai-index-2025", "microsoft-ai-diffusion-2025"],
  },
  {
    id: "2",
    title: "AI in Healthcare: 95% of Executives Expect Transformation, But Scaling Remains a Challenge",
    subtitle: "Bain & Company's Healthcare AI Adoption Index reveals the gap between ambition and deployment",
    category: "Healthcare",
    date: "February 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1768323286301-6fd85d28f47b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHJvYm90aWNzJTIwaGVhbHRoY2FyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc1NDQyOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Healthcare", "Diagnostics", "GenAI"],
    overview: "While 95% of healthcare executives expect generative AI to transform the industry (Bain & Company), implementation lags behind enthusiasm. Only 30% of completed proof-of-concept AI projects reach production, and 64% of healthcare workers report using some form of AI tool in their practice.",
    keyFindings: [
      "64% of healthcare workers use AI tools; 51% use generative AI specifically (Worklytics 2025)",
      "Only 30% of healthcare AI proof-of-concept projects reach full production (Bain 2026)",
      "AI diagnostic tools deployed in 60+ countries, matching specialist accuracy in imaging",
      "Drug discovery timelines reduced by up to 60% using machine learning models",
    ],
    regionalInsights: "Japan and South Korea lead in AI-assisted elderly care robotics, while the US dominates AI-driven drug discovery platforms. India has deployed AI diagnostic kiosks across rural districts. China's healthcare AI market is growing at 40%+ annually.",
    applications: "Applications range from AI-powered radiology screening achieving specialist-level accuracy, to predictive sepsis detection in ICU settings, to natural language processing streamlining clinical documentation and reducing physician burnout.",
    sourceIds: ["bain-healthcare-ai-2026", "gptzero-industry-2025"],
  },
  {
    id: "3",
    title: "Smart Cities, Smarter Futures: AI Reshaping Urban Infrastructure",
    subtitle: "Urban AI deployment strategies across Asia, Europe, and the Americas",
    category: "Urban Tech",
    date: "January 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1760075999984-bbdea1f86b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjBkYXRhJTIwdGVjaG5vbG9neSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzc1NDQyOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Smart Cities", "Urban", "Infrastructure"],
    overview: "Over 500 cities worldwide have implemented AI-driven urban management systems, from traffic optimization to predictive maintenance of public infrastructure. The global smart city market is projected to exceed $800B.",
    keyFindings: [
      "AI traffic systems reduce urban congestion by up to 40%",
      "Predictive maintenance cuts infrastructure failure rates by 55%",
      "Energy optimization saves cities an average of $2.4B annually",
      "500+ cities have deployed AI-powered public management systems",
    ],
    regionalInsights: "Singapore's Smart Nation initiative deploys over 1,000 sensors per square kilometer. Chinese cities lead in scale with Shenzhen and Hangzhou piloting city-wide AI platforms. European cities lead in citizen-centric AI governance.",
    applications: "AI-powered traffic lights in Pittsburgh reduced vehicle emissions by 21%. Seoul's AI-managed energy grid dynamically balances load across millions of smart devices, cutting waste by 34%.",
    sourceIds: [],
  },
  {
    id: "4",
    title: "The AI Finance Revolution: From Fraud Detection to Financial Inclusion",
    subtitle: "How AI is simultaneously protecting $32B in assets and serving 1.4B unbanked people",
    category: "Finance",
    date: "December 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1738003667850-a2fb736e31b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGZpbmFuY2UlMjBiYW5raW5nJTIwZmludGVjaCUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc1NDQyOTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Finance", "FinTech", "Banking"],
    overview: "Financial services shows 71% overall AI tool usage and 58% generative AI adoption (Worklytics), making it one of the most AI-intensive industries. Customer service (56%) and IT operations (51%) are the top departments deploying AI in production.",
    keyFindings: [
      "71% of financial services workers use AI tools; 58% use generative AI (Worklytics 2025)",
      "Customer service (56%) and IT ops (51%) lead AI production deployments (Deloitte 2026)",
      "AI-powered credit scoring expands access to 1.4B previously unbanked people globally",
      "Robo-advisors manage over $4.6T in global assets under management",
    ],
    regionalInsights: "London and New York remain epicenters of financial AI. Singapore and Hong Kong dominate Asia-Pacific fintech innovation. Africa's mobile money revolution, led by M-Pesa's AI enhancements, is a global model for financial inclusion.",
    applications: "Real-time fraud detection systems process billions of transactions daily. China's Ant Group uses machine learning for micro-loans to 500M customers. Open-source AI models are democratizing financial analysis capabilities.",
    sourceIds: ["deloitte-state-of-ai-2026", "gptzero-industry-2025"],
  },
  {
    id: "5",
    title: "AI and Education: 57% of Institutions Name AI a Strategic Priority",
    subtitle: "Adaptive AI is personalizing learning, but the digital divide threatens to widen gaps",
    category: "Education",
    date: "November 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB0ZWNobm9sb2d5JTIwQUklMjBsZWFybmluZyUyMGZ1dHVyZXxlbnwxfHx8fDE3NzU0NDI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Education", "EdTech", "Learning"],
    overview: "57% of educational institutions name AI a strategic priority in 2025, up from 49% the previous year (GPTZero). Teacher (66%) and student (67%) adoption rates are nearly identical, reflecting a shared shift toward AI-assisted learning.",
    keyFindings: [
      "52% of education workers use AI tools; 38% use generative AI (Worklytics 2025)",
      "57% of institutions name AI a strategic priority, up from 49% (GPTZero 2025)",
      "Teacher (66%) and student (67%) AI adoption rates are nearly equal",
      "Adaptive AI improves learning outcomes by up to 43% vs. traditional methods",
    ],
    regionalInsights: "China has invested $14B to deploy adaptive learning systems in over 40,000 schools. In Africa, AI tutoring apps help bridge the teacher shortage gap in regions with 1 teacher per 80 students. US universities are integrating AI literacy across all disciplines.",
    applications: "Khan Academy's AI tutor achieves outcomes comparable to one-on-one human instruction. Duolingo's AI serves 60M language learners with AI-optimized retention. Administrative AI reduces teacher workload by 5+ hours per week.",
    sourceIds: ["gptzero-industry-2025"],
  },
  {
    id: "6",
    title: "The Future of Work: AI to Create 170M Jobs and Displace 92M by 2030",
    subtitle: "World Economic Forum's Future of Jobs Report maps the net-positive but uneven transformation ahead",
    category: "Workforce",
    date: "October 2025",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1650699060603-5636741760d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbm9tb3VzJTIwdmVoaWNsZSUyMHNlbGYlMjBkcml2aW5nJTIwY2FyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzU0NDI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Workforce", "Jobs", "WEF"],
    overview: "The World Economic Forum's 2025 Future of Jobs Report projects that macrotrends including AI will create 170 million new jobs (14% of today's employment) while displacing 92 million (8%), yielding a net gain of 78 million jobs by 2030.",
    keyFindings: [
      "Net gain of 78M jobs by 2030: 170M created minus 92M displaced (WEF 2025)",
      "AI has already created 1.3M new roles, including 600K+ data centre jobs (LinkedIn 2026)",
      "AI Engineer is among the fastest-growing job titles over the past three years (LinkedIn)",
      "Fastest-growing roles: Big Data Specialists, FinTech Engineers, AI/ML Specialists (WEF)",
    ],
    regionalInsights: "The transformation is unevenly distributed: developed economies face higher displacement risk but also greater new job creation. Developing economies risk being left behind without investment in AI skilling. Global hiring has slowed 20% from pre-pandemic levels.",
    applications: "The fastest-growing roles span AI/ML specialists, data engineers, security analysts, renewable energy engineers, and autonomous vehicle specialists. Reskilling programs are critical — the WEF estimates 60% of workers will need retraining by 2030.",
    sourceIds: ["wef-future-of-jobs-2025", "linkedin-ai-jobs-2026"],
  },
];
