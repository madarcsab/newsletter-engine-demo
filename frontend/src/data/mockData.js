export const mockPendingNewsletters = [
  {
    id: "pend_1",
    sender: "TLDR AI <ai@tldr.tech>",
    subject: "TLDR AI: Gemini 1.5 Flash updates, Agentic Coding tools & Vercel v0",
    date: "2026-06-29",
    category: "AI",
    rawContent: `
      <div style="font-family: sans-serif; color: #333;">
        <h2>Gemini 1.5 Flash Unleashed</h2>
        <p>Google has rolled out updates to Gemini 1.5 Flash, bringing faster speeds, reduced API costs, and structured JSON output options. This allows developers to use it for data extraction tasks at 90% lower costs than previous models.</p>
        <p>Checkout their <a href="https://ai.google.dev/gemini-api/docs">Gemini API Documentation</a> for structured schemas.</p>
        
        <h2>Cursor Composer & Agentic coding</h2>
        <p>Cursor has gained massive popularity. Teams are building apps in minutes using Composer mode and workspace index parameters. Review this repository of custom rules: <a href="https://github.com/profile/cursorrules">Custom Cursorrules Library</a>.</p>
        
        <h2>Vercel v0 Updates</h2>
        <p>Vercel's v0 now supports full Next.js project rendering. Learn more here: <a href="https://v0.dev/docs">v0 Dev Docs</a>.</p>
      </div>
    `,
    extractedCard: {
      title: "Gemini API Upgrades & Cursor Composer Rules",
      summary: "Google's Gemini 1.5 Flash updates offer cheap structured outputs. Developer workflows are shifting from basic autocomplete to agentic codebase edits using tools like Cursor Composer rules.",
      actionableTips: [
        "Use Gemini 1.5 Flash JSON Schema mode to significantly reduce parser pipeline costs.",
        "Implement .cursorrules in your workspace root to enforce project guidelines for AI coding assistants.",
        "Use v0.dev for rapid UI mockups and export them directly to Next.js components."
      ],
      links: [
        { label: "Gemini API Documentation", url: "https://ai.google.dev/gemini-api/docs" },
        { label: "Custom Cursorrules Library", url: "https://github.com/profile/cursorrules" },
        { label: "v0 Dev Docs", url: "https://v0.dev/docs" }
      ],
      tags: ["Gemini", "AI Coding", "Vercel", "Tailwind"]
    }
  },
  {
    id: "pend_2",
    sender: "Andrew Huberman <newsletter@hubermanlab.com>",
    subject: "Huberman Lab: Protocols for Decreasing Cortisol & Boosting Cognitive Focus",
    date: "2026-06-28",
    category: "Health",
    rawContent: `
      <div style="font-family: sans-serif; color: #333;">
        <h2>Non-Sleep Deep Rest (NSDR)</h2>
        <p>NSDR is a highly effective protocol for down-regulating the nervous system, dropping baseline cortisol, and restoring dopaminergic pools. A simple 10-minute session outperforms mid-day naps without causing sleep inertia.</p>
        <p>Dr. Huberman explains the science in this <a href="https://youtube.com/watch?v=NSDR1">NSDR Science Video</a>.</p>
        <p>Check the clinical data in this <a href="https://clinicaltrials.gov/study/NSDR">NSDR Study Registry</a>.</p>
      </div>
    `,
    extractedCard: {
      title: "NSDR Protocols for Sleep & Cortisol Management",
      summary: "Non-Sleep Deep Rest (NSDR) is a scientifically validated protocol to reduce cortisol levels, recover focus, and restore dopamine. Ten minutes of NSDR helps offset sleep deprivation without afternoon drowsiness.",
      actionableTips: [
        "Perform a 10-20 minute NSDR session in the early afternoon to clear mental fatigue.",
        "Utilize deep exhalation cycles (double inhale, long sigh exhale) to shift autonomic tone to parasympathetic mode.",
        "Substitute coffee after 2 PM with NSDR to avoid sleep onset disruption."
      ],
      links: [
        { label: "NSDR Science Video", url: "https://youtube.com/watch?v=NSDR1" },
        { label: "NSDR Study Registry", url: "https://clinicaltrials.gov/study/NSDR" }
      ],
      tags: ["NSDR", "Neuroscience", "Sleep", "Cortisol"]
    }
  },
  {
    id: "pend_3",
    sender: "The Milk Road <newsletter@milkroad.com>",
    subject: "Milk Road: SaaS multiples stabilize, H1 VC funding & Series A checklist",
    date: "2026-06-27",
    category: "Finance",
    rawContent: `
      <div style="font-family: sans-serif; color: #333;">
        <h2>SaaS Multiples Report</h2>
        <p>Public SaaS multiples are currently sitting stable at 7x-9x ARR. Generative AI startups remain outliers, commanding 20x+ valuations, though diligence cycles are lengthening. Read full report: <a href="https://pitchbook.com/h1-report">Pitchbook SaaS H1 Review</a>.</p>
        <p>Track live SaaS valuations on: <a href="https://publiccomps.com/multiples">Public Comps Multiples Index</a>.</p>
      </div>
    `,
    extractedCard: {
      title: "SaaS Valuation Multiples & Capital Efficiency",
      summary: "H1 2026 VC trends show SaaS multiples stabilizing at 7-9x ARR, while generative AI infrastructure retains high premium valuations. Investors are prioritizing high net revenue retention (NRR) over raw growth.",
      actionableTips: [
        "Focus on net revenue retention (NRR) above 110% to command premium multiples.",
        "Prepare a clean capital efficiency index (LTV/CAC > 3) before engaging Series A investors.",
        "Track public SaaS indicators to model discount rate variances for private valuation projections."
      ],
      links: [
        { label: "Pitchbook SaaS H1 Review", url: "https://pitchbook.com/h1-report" },
        { label: "Public Comps Multiples Index", url: "https://publiccomps.com/multiples" }
      ],
      tags: ["SaaS Multiples", "VC Funding", "Series A", "Valuations"]
    }
  }
];

export const mockApprovedLibrary = [
  {
    id: "appr_1",
    sender: "TLDR AI <ai@tldr.tech>",
    subject: "TLDR AI: Claude 3.5 Sonnet Artifacts, Vercel AI SDK Integration",
    date: "2026-06-25",
    category: "AI",
    title: "Claude 3.5 Sonnet Artifacts & Vercel AI SDK v3",
    summary: "Claude 3.5 Sonnet introduces 'Artifacts', which displays code, svgs, and dashboards in a split UI. Combined with the Vercel AI SDK, developers can build interactive chatbots that stream structured web pages.",
    actionableTips: [
      "Use Vercel AI SDK `useChat` with renderers to build interactive chatbot components.",
      "Integrate Sonnet's XML tags to segment code files from regular conversational responses."
    ],
    links: [
      { label: "Vercel AI SDK Docs", url: "https://sdk.vercel.ai/docs" },
      { label: "Claude Artifacts Guide", url: "https://anthropic.com/claude" }
    ],
    tags: ["Claude 3.5", "Anthropic", "Vercel SDK", "Chatbots"]
  },
  {
    id: "appr_2",
    sender: "Dr. Rhonda Patrick <foundmyfitness@foundmyfitness.com>",
    subject: "FoundMyFitness: Micronutrients, Sulforaphane & Heat Shock Proteins",
    date: "2026-06-24",
    category: "Health",
    title: "Sulforaphane, Broccoli Sprouts & Nrf2 Activation",
    summary: "Rhonda Patrick provides clinical data showing that sulforaphane, found abundantly in broccoli sprouts, is one of the most potent activators of the Nrf2 pathway, aiding detoxification and cellular defense.",
    actionableTips: [
      "Freeze broccoli sprouts before blending to double bioavailable sulforaphane levels.",
      "Activate heat shock proteins via sauna use (20 mins at 170°F, 3-4 times weekly) to improve cardiovascular health."
    ],
    links: [
      { label: "FoundMyFitness Sulforaphane Guide", url: "https://foundmyfitness.com/sulforaphane" }
    ],
    tags: ["Sulforaphane", "Sauna", "Longevity", "Nrf2"]
  },
  {
    id: "appr_3",
    sender: "Tomasz Tunguz <tomasz@tunguz.com>",
    subject: "Tomasz Tunguz: The 2026 IPO Market and Capital Staging Rates",
    date: "2026-06-23",
    category: "Finance",
    title: "IPO Market Windows & Private Financing Capital Staging",
    summary: "The IPO window remains tight, causing late-stage companies to leverage structured debt and extension rounds. Startups should optimize burn rates to achieve a 24-month cash runway.",
    actionableTips: [
      "Extend financing runways via venture debt if equity dilutions are unfavorable.",
      "Focus on cashflow breakeven milestones to gain pricing power during negotiations."
    ],
    links: [
      { label: "Tunguz Valuation Analysis", url: "https://tomtunguz.com/ipo-valuations" }
    ],
    tags: ["IPO Market", "Venture Debt", "Valuations", "Runway"]
  }
];

export const mockConfigurations = [
  {
    category: "AI",
    gmailLabel: "newsletter-ai",
    active: true,
    prompt: "You are an AI research assistant. Extract highlights from this email. Ignore general startup news. Strictly hunt for: GitHub repositories, open-source software libraries, code tutorials, and software tool announcements. Keep original URLs in markdown [text](url). Return JSON format."
  },
  {
    category: "Health",
    gmailLabel: "newsletter-health",
    active: true,
    prompt: "You are a clinical biology research assistant. Extract insights from this text. Focus strictly on: clinical trials, scientific biohacking protocols (sauna, sleep, diet, supplements), molecular biology updates (Nrf2, AMPK), and dosage criteria. Keep original URLs. Return JSON."
  },
  {
    category: "Finance",
    gmailLabel: "newsletter-finance",
    active: true,
    prompt: "You are a venture capital investment researcher. Parse this content. Extract: funding rounds (Series A/B, VC firms), SaaS multiples, stock market indices, and M&A valuations. Ignore opinion pieces. Keep original URLs. Return JSON."
  }
];

export const mockMediaEnrichment = {
  "Gemini API Upgrades & Cursor Composer Rules": {
    videos: [
      { title: "Building apps with Cursor Composer (Step-by-step)", channel: "CodeWithMe", url: "https://youtube.com/watch?v=cursor-composer" },
      { title: "Gemini 1.5 Flash: Setup structured output JSON", channel: "DevAI", url: "https://youtube.com/watch?v=gemini-flash-json" }
    ],
    news: [
      { title: "Vercel v0 introduces AI component stream features", source: "TechCrunch", url: "https://techcrunch.com/v0-vercel" },
      { title: "OpenAI vs Gemini: The pricing wars in Flash models", source: "VentureBeat", url: "https://venturebeat.com/flash-pricing" }
    ]
  },
  "NSDR Protocols for Sleep & Cortisol Management": {
    videos: [
      { title: "Dr. Andrew Huberman: 10-Minute NSDR Protocol", channel: "Huberman Lab Clip", url: "https://youtube.com/watch?v=nsdr-clip" },
      { title: "The neuroscience of deep rest and cortisol recovery", channel: "BrainScience", url: "https://youtube.com/watch?v=neuroscience-rest" }
    ],
    news: [
      { title: "Clinical trials validate non-sleep deep rest benefits on memory", source: "Harvard Health", url: "https://health.harvard.edu/nsdr-memory" }
    ]
  },
  "SaaS Valuation Multiples & Capital Efficiency": {
    videos: [
      { title: "SaaS Valuation Multiples Explained (2026 Guide)", channel: "StartupCapital", url: "https://youtube.com/watch?v=saasval" }
    ],
    news: [
      { title: "PitchBook H1 Report: Startups optimize cash runway as funding tightens", source: "Bloomberg", url: "https://bloomberg.com/pitchbook-h1" }
    ]
  }
};
