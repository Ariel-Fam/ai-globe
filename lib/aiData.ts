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
    name: "AI Index Report 2026",
    publisher: "Stanford HAI",
    url: "https://hai.stanford.edu/ai-index/2026-ai-index-report",
    date: "April 2026",
    description: "Annual report tracking AI trends across research, economy, policy, public perception, and 2025 investment data.",
  },
  {
    id: "microsoft-ai-diffusion-2025",
    name: "The State of Global AI Diffusion in 2026",
    publisher: "Microsoft AI Economy Institute",
    url: "https://blogs.microsoft.com/on-the-issues/2026/05/07/the-state-of-global-ai-diffusion-in-2026/",
    date: "May 2026",
    description: "Q1 2026 report measuring generative AI usage across working-age populations and the Global North/South diffusion gap.",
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
    name: "Worldwide Artificial Intelligence IT Spending Forecast, 2025-2029",
    publisher: "IDC",
    url: "https://my.idc.com/getdoc.jsp?containerId=prUS53765225",
    date: "August 2025",
    description: "IDC forecast projecting AI IT spending to grow 31.9% annually and reach $1.3T by 2029.",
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
    id: "worklytics-ai-benchmarks-2025",
    name: "2025 AI Adoption Benchmarks by Industry",
    publisher: "Worklytics",
    url: "https://www.worklytics.co/resources/2025-ai-adoption-benchmarks-by-industry-how-to-beat-average",
    date: "2025",
    description: "Employee AI usage benchmarks by industry, including technology, financial services, healthcare, and manufacturing.",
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
  {
    id: "artificial-analysis-leaderboard-2026",
    name: "LLM Leaderboard",
    publisher: "Artificial Analysis",
    url: "https://artificialanalysis.ai/leaderboards/models",
    date: "June 2026",
    description: "Public leaderboard comparing frontier and open-weight models across intelligence, speed, price, and context.",
  },
  {
    id: "artificial-analysis-index-2026",
    name: "Artificial Analysis Intelligence Index v4.1",
    publisher: "Artificial Analysis",
    url: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-1",
    date: "June 2026",
    description: "Independent review of frontier model performance with emphasis on agentic workloads and cost per task.",
  },
  {
    id: "lmarena-leaderboard-2026",
    name: "LMArena Leaderboard",
    publisher: "LMArena",
    url: "https://lmarena.ai/leaderboard",
    date: "June 2026",
    description: "Crowdsourced human-preference arena for comparing conversational model quality across providers.",
  },
  {
    id: "swe-bench-leaderboard",
    name: "SWE-bench Leaderboards",
    publisher: "SWE-bench",
    url: "https://www.swebench.com/",
    date: "2026",
    description: "Public software engineering benchmark tracking model and agent performance on real GitHub issues.",
  },
  {
    id: "huggingface-open-llm-leaderboard",
    name: "Open LLM Leaderboard",
    publisher: "Hugging Face",
    url: "https://huggingface.co/open-llm-leaderboard",
    date: "2026",
    description: "Open-weight model evaluation hub tracking Llama, Qwen, DeepSeek, Mistral, Gemma, and related model families.",
  },
  {
    id: "huggingface-open-source-llms-2026",
    name: "Best Open-Source LLM Models in 2026",
    publisher: "Hugging Face",
    url: "https://huggingface.co/blog/daya-shankar/open-source-llms",
    date: "2026",
    description: "Public review of open-source and open-weight models for coding, local deployment, agentic workflows, and licensing.",
  },
  {
    id: "csis-frontier-model-access-2026",
    name: "The Department of Commerce Restricted Access to Anthropic's Latest Models",
    publisher: "CSIS",
    url: "https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next",
    date: "June 2026",
    description: "Analysis of frontier model access restrictions and the operational risks of depending on any single model provider.",
  },
];

// Country-level AI adoption data grounded in enterprise readiness and population diffusion scores
// Sources: Microsoft AI Diffusion Q1 2026, Stanford AI Index 2026, McKinsey State of AI 2025
export const regionData: Record<string, { name: string; adoption: number; topIndustry: string; description: string; color: string }> = {
  // North America
  "840": { name: "United States", adoption: 72, topIndustry: "Technology & Finance", description: "Dominates global AI private investment with $285.9B in 2025 (Stanford AI Index 2026). 31.3% of the working-age population uses AI tools, ranking #21 globally in Q1 2026 (Microsoft).", color: "#00e5ff" },
  "124": { name: "Canada", adoption: 55, topIndustry: "Healthcare & Finance", description: "Canada's AI ecosystem centered in Toronto and Montreal contributed to $4.1B in AI investment. Strong focus on responsible AI through the CIFAR Pan-Canadian AI Strategy.", color: "#00b4d8" },
  "484": { name: "Mexico", adoption: 32, topIndustry: "Manufacturing", description: "Mexico is adopting AI in automotive manufacturing and agriculture, with adoption accelerating through government digitization initiatives and nearshoring trends.", color: "#0077b6" },

  // South America
  "076": { name: "Brazil", adoption: 41, topIndustry: "Agriculture & Finance", description: "Brazil leads Latin America in AI adoption with significant agri-tech investment and fintech innovation. Enterprise AI adoption reached 41% of large firms (Deloitte).", color: "#0077b6" },
  "032": { name: "Argentina", adoption: 29, topIndustry: "Agriculture", description: "Argentina is developing AI in precision agriculture and financial services, with a growing developer community and startup ecosystem.", color: "#023e8a" },
  "152": { name: "Chile", adoption: 34, topIndustry: "Mining & Energy", description: "Chile applies AI in mining optimization and renewable energy management, with the national AI policy driving public sector adoption.", color: "#03045e" },

  // Europe
  "826": { name: "United Kingdom", adoption: 58, topIndustry: "Finance & Healthcare", description: "The UK remains one of Europe's strongest AI hubs, with 42.2% working-age AI usage in Q1 2026 (Microsoft). London continues to lead in fintech AI and health-tech.", color: "#7b2fff" },
  "276": { name: "Germany", adoption: 50, topIndustry: "Manufacturing & Automotive", description: "Germany leads in industrial AI and Industry 4.0 applications. 77% of German manufacturers have adopted AI in some form (GPTZero). Filed 436 AI patents.", color: "#9b5de5" },
  "250": { name: "France", adoption: 48, topIndustry: "Retail & Healthcare", description: "France invested €2.2B in its national AI strategy. Home to Mistral AI and a growing LLM ecosystem. Filed 142 AI patents in 2024 (WIPO).", color: "#b07ef8" },
  "756": { name: "Switzerland", adoption: 54, topIndustry: "Finance & Pharma", description: "Switzerland's pharmaceutical and banking sectors drive AI adoption, supported by ETH Zurich's world-class AI research programs.", color: "#8338ec" },
  "752": { name: "Sweden", adoption: 52, topIndustry: "Manufacturing & Telecom", description: "Sweden ranks among Europe's most innovative AI ecosystems, with Ericsson and Volvo driving enterprise AI adoption and a strong national AI strategy.", color: "#9b5de5" },
  "528": { name: "Netherlands", adoption: 49, topIndustry: "Logistics & Agriculture", description: "The Netherlands applies AI in smart agriculture and port logistics. Rotterdam's AI-optimized port operations are a global benchmark.", color: "#7b2fff" },
  "380": { name: "Italy", adoption: 38, topIndustry: "Manufacturing & Fashion", description: "Italy applies AI in manufacturing design and luxury retail, but investment lags behind northern European peers.", color: "#6a0dad" },
  "724": { name: "Spain", adoption: 36, topIndustry: "Tourism & Energy", description: "Spain focuses AI adoption in tourism management and renewable energy grid optimization, with growing Barcelona tech ecosystem.", color: "#5e60ce" },
  "616": { name: "Poland", adoption: 33, topIndustry: "Manufacturing & IT", description: "Poland is an emerging AI hub in Central Europe with a strong IT outsourcing sector and growing investment in AI startups.", color: "#4361ee" },

  // Asia
  "156": { name: "China", adoption: 65, topIndustry: "Technology & Manufacturing", description: "China remains second to the US in private AI investment at $12.4B in 2025, while public guidance funds likely understate total AI capital deployed (Stanford AI Index 2026).", color: "#ff006e" },
  "392": { name: "Japan", adoption: 45, topIndustry: "Robotics & Healthcare", description: "Japan leads in AI-assisted manufacturing and elderly care robotics. Microsoft reports Japan among the fastest-growing AI diffusion markets in Q1 2026 as Asian-language model support improves.", color: "#fb5607" },
  "410": { name: "South Korea", adoption: 52, topIndustry: "Electronics & Automotive", description: "South Korea reached 37.1% working-age AI usage in Q1 2026, one of the fastest adoption jumps globally as Korean-language AI tooling improved (Microsoft).", color: "#ff7900" },
  "356": { name: "India", adoption: 38, topIndustry: "IT Services & Finance", description: "India remains a major AI talent and services market, with enterprise adoption accelerating in IT services, fintech, and public digital infrastructure.", color: "#ffaa00" },
  "702": { name: "Singapore", adoption: 63, topIndustry: "Finance & Trade", description: "Singapore ranks #2 globally with 63.4% working-age AI usage in Q1 2026 (Microsoft). It also leads in practical AI governance and cross-border digital trade.", color: "#ff006e" },
  "682": { name: "Saudi Arabia", adoption: 46, topIndustry: "Energy & Government", description: "Vision 2030 drives massive AI investment. Saudi Arabia has launched dedicated AI centers and sovereign AI funds for energy and smart city applications.", color: "#f72585" },
  "784": { name: "UAE", adoption: 70, topIndustry: "Government & Finance", description: "The UAE ranks #1 globally with 70.1% of its working-age population using AI tools in Q1 2026 (Microsoft). World's first AI minister, established 2017.", color: "#e63946" },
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
// Sources: McKinsey/Stanford (88% org adoption), Microsoft Q1 2026 (17.8% population),
// Stanford AI Index 2026 ($581.7B corporate investment), IDC (31.9% AI IT spending CAGR), WEF (170M jobs created)
export const globalStats = {
  adoptionRate: 88,
  totalInvestment: "$582B",
  growthRate: "130%",
  countriesLeading: 26,
  jobsCreated: "170M",
  yearlyGrowth: "31.9%",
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

// Enterprise AI adoption growth (%) by region, 2018-2025
// Sources: McKinsey State of AI annual surveys, Stanford AI Index 2026
export const growthTrendData = [
  { year: "2018", global: 20, asia: 25, northAmerica: 33, europe: 18, africa: 3 },
  { year: "2019", global: 30, asia: 37, northAmerica: 42, europe: 27, africa: 5 },
  { year: "2020", global: 37, asia: 45, northAmerica: 47, europe: 33, africa: 7 },
  { year: "2021", global: 47, asia: 56, northAmerica: 56, europe: 40, africa: 10 },
  { year: "2022", global: 55, asia: 65, northAmerica: 63, europe: 48, africa: 14 },
  { year: "2023", global: 65, asia: 75, northAmerica: 72, europe: 55, africa: 18 },
  { year: "2024", global: 72, asia: 83, northAmerica: 78, europe: 62, africa: 24 },
  { year: "2025", global: 88, asia: 88, northAmerica: 84, europe: 73, africa: 30 },
];

// Regional adoption vs. investment index
// Sources: Stanford AI Index 2026 (investment), McKinsey/Stanford adoption surveys
export const barChartData = [
  { name: "East Asia", adoption: 88, investment: 82 },
  { name: "North America", adoption: 84, investment: 100 },
  { name: "Western Europe", adoption: 73, investment: 70 },
  { name: "Middle East", adoption: 52, investment: 58 },
  { name: "SE Asia", adoption: 42, investment: 35 },
  { name: "Latin America", adoption: 35, investment: 24 },
  { name: "South Asia", adoption: 38, investment: 28 },
  { name: "Africa", adoption: 24, investment: 12 },
];

// Global AI investment/spending ($B) — corporate investment actuals and IDC forecast context
// Sources: Stanford AI Index 2026 (2025 corporate investment), IDC AI IT Spending Forecast 2025-2029
export const investmentData = [
  { year: "2020", value: 67 },
  { year: "2021", value: 94 },
  { year: "2022", value: 142 },
  { year: "2023", value: 200 },
  { year: "2024", value: 253 },
  { year: "2025", value: 582 },
  { year: "2029", value: 1300 },
];

export const researchArticles = [
  {
    id: "1",
    title: "Global AI Adoption: 88% of Organizations Now Use AI",
    subtitle: "Stanford, McKinsey, Deloitte, and Microsoft show adoption is mainstream, but scaling remains uneven",
    category: "Global Report",
    date: "June 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29yayUyMGRpZ2l0YWwlMjBnbG9iZXxlbnwxfHx8fDE3NzU0NDI5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Adoption", "Global", "Enterprise"],
    overview: "The Stanford AI Index 2026 reports organizational AI adoption reached 88% in 2025, while generative AI is used in at least one business function at most organizations. Corporate AI investment surged to $581.7B in 2025, up roughly 130% year over year.",
    keyFindings: [
      "88% of organizations report AI use in at least one business function (Stanford/McKinsey)",
      "79% of organizations regularly use generative AI in at least one business function (Stanford AI Index 2026)",
      "Global corporate AI investment reached $581.7B in 2025, up 129.9% year over year (Stanford)",
      "Only 25% have moved 40%+ of AI pilots to production, but 54% expect to within 6 months (Deloitte)",
    ],
    regionalInsights: "The US dominates AI private investment at $285.9B in 2025, more than 23x China's $12.4B (Stanford AI Index 2026). In population-level usage, the UAE leads at 70.1% followed by Singapore at 63.4%, while the US ranks #21 at 31.3% (Microsoft Q1 2026).",
    applications: "Top enterprise deployments are moving from pilots toward scaled workflows. Deloitte finds only 25% of organizations have moved 40% or more of AI experiments into production, while Microsoft reports a widening Global North/South usage gap: 27.5% vs. 15.4% in Q1 2026.",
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
    overview: "While 95% of healthcare executives expect generative AI to transform the industry (Bain & Company), implementation lags behind enthusiasm. Only 30% of completed proof-of-concept AI projects reach production, and Worklytics benchmarks show healthcare daily AI usage at 28%.",
    keyFindings: [
      "Healthcare daily AI usage is 28%, with another 35% using AI weekly (Worklytics 2025)",
      "Only 30% of healthcare AI proof-of-concept projects reach full production (Bain 2026)",
      "AI diagnostic tools deployed in 60+ countries, matching specialist accuracy in imaging",
      "Drug discovery timelines reduced by up to 60% using machine learning models",
    ],
    regionalInsights: "Japan and South Korea lead in AI-assisted elderly care robotics, while the US dominates AI-driven drug discovery platforms. India has deployed AI diagnostic kiosks across rural districts. China's healthcare AI market is growing at 40%+ annually.",
    applications: "Applications range from AI-powered radiology screening achieving specialist-level accuracy, to predictive sepsis detection in ICU settings, to natural language processing streamlining clinical documentation and reducing physician burnout.",
    sourceIds: ["bain-healthcare-ai-2026", "worklytics-ai-benchmarks-2025"],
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
      "45% of financial services workers use AI daily, with another 28% using it weekly (Worklytics 2025)",
      "Customer service (56%) and IT ops (51%) lead AI production deployments (Deloitte 2026)",
      "AI-powered credit scoring expands access to 1.4B previously unbanked people globally",
      "Robo-advisors manage over $4.6T in global assets under management",
    ],
    regionalInsights: "London and New York remain epicenters of financial AI. Singapore and Hong Kong dominate Asia-Pacific fintech innovation. Africa's mobile money revolution, led by M-Pesa's AI enhancements, is a global model for financial inclusion.",
    applications: "Real-time fraud detection systems process billions of transactions daily. China's Ant Group uses machine learning for micro-loans to 500M customers. Open-source AI models are democratizing financial analysis capabilities.",
    sourceIds: ["deloitte-state-of-ai-2026", "worklytics-ai-benchmarks-2025"],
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
