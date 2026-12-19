export type Service = {
  slug: string;
  index: string;
  title: string;
  icon: "code" | "terminal" | "neural" | "flow" | "megaphone" | "target" | "layers";
  tagline: string;
  summary: string;
  deliverables: string[];
  benefits: string[];
  accent: string;
  cta: string;
};

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    index: "01",
    title: "Website Development",
    icon: "code",
    tagline: "Fast, cinematic sites that sell.",
    summary:
      "Marketing sites, corporate platforms, landing pages and custom web applications engineered for speed, search visibility and conversion — built on modern frameworks with an editorial design sensibility.",
    deliverables: [
      "Business websites",
      "Corporate websites",
      "Landing pages",
      "E-commerce platforms",
      "Custom web applications",
    ],
    benefits: [
      "Sub-second loads and 90+ performance budgets",
      "Structured data & technical SEO baked in",
      "Editable content your team can actually manage",
    ],
    accent: "#ff5a1f",
    cta: "Enquire about a website",
  },
  {
    slug: "software-development",
    index: "02",
    title: "Software Development",
    icon: "terminal",
    tagline: "Systems that run the business.",
    summary:
      "Custom business software, SaaS products, CRM builds, management platforms and API integrations — architected for scale, tested for reliability and documented for handover.",
    deliverables: [
      "Custom business software",
      "SaaS applications",
      "CRM systems",
      "Management platforms",
      "API integrations",
    ],
    benefits: [
      "Typed, tested, maintainable codebases",
      "Role-based access, audit trails and security reviews",
      "Integration with the tools you already pay for",
    ],
    accent: "#35d6c4",
    cta: "Enquire about software",
  },
  {
    slug: "ai-agents",
    index: "03",
    title: "AI Agents & Intelligent Systems",
    icon: "neural",
    tagline: "Assistants that work while you sleep.",
    summary:
      "AI customer support, sales assistants, knowledge-grounded chat agents and workflow-level AI that plugs into your data, your tone of voice and your existing tools — with guardrails and human handoff.",
    deliverables: [
      "AI customer support",
      "AI sales assistants",
      "Intelligent business agents",
      "AI workflow integration",
      "Knowledge-based assistants",
    ],
    benefits: [
      "Instant first response, 24/7 coverage",
      "Grounded on your documents to limit hallucination",
      "Escalation paths that keep humans in control",
    ],
    accent: "#8b7dff",
    cta: "Enquire about AI agents",
  },
  {
    slug: "business-automation",
    index: "04",
    title: "Business Automation",
    icon: "flow",
    tagline: "Remove the repetitive 40%.",
    summary:
      "Lead management, email automation, CRM hygiene, workflow orchestration and reporting systems that connect your stack end-to-end so information stops being retyped and nothing falls through.",
    deliverables: [
      "Lead management",
      "Email automation",
      "CRM automation",
      "Workflow orchestration",
      "Reporting systems",
    ],
    benefits: [
      "Hours returned to the team every week",
      "One source of truth across tools",
      "Automated follow-up that never forgets a lead",
    ],
    accent: "#ff8a3d",
    cta: "Enquire about automation",
  },
  {
    slug: "digital-media-marketing",
    index: "05",
    title: "Digital Media Marketing",
    icon: "megaphone",
    tagline: "Attention, earned and compounded.",
    summary:
      "Social media strategy, content marketing, organic growth systems, campaign optimisation and brand development — planned around measurable demand, not vanity metrics.",
    deliverables: [
      "Social media strategy",
      "Content marketing",
      "Organic growth",
      "Campaign optimization",
      "Brand development",
    ],
    benefits: [
      "A repeatable content engine with clear ownership",
      "Campaigns optimised against revenue signals",
      "Brand systems that stay consistent at scale",
    ],
    accent: "#ffb877",
    cta: "Enquire about marketing",
  },
  {
    slug: "lead-generation",
    index: "06",
    title: "Lead Generation",
    icon: "target",
    tagline: "Pipeline, engineered.",
    summary:
      "B2B prospect research, lead qualification, funnel optimisation, conversion systems and automated follow-up sequences that turn cold attention into booked, qualified conversations.",
    deliverables: [
      "B2B prospect research",
      "Lead qualification",
      "Funnel optimization",
      "Conversion systems",
      "Automated follow-ups",
    ],
    benefits: [
      "Qualified lists built from real intent signals",
      "Funnels instrumented from click to call",
      "Follow-up sequences that keep deals warm",
    ],
    accent: "#ff5a1f",
    cta: "Enquire about lead gen",
  },
  {
    slug: "product-design-uiux",
    index: "07",
    title: "Product Design & UI/UX",
    icon: "layers",
    tagline: "Interfaces people understand instantly.",
    summary:
      "Product strategy, wireframing, interactive prototypes, design systems and UX optimisation — research-led design work that reduces friction and makes complex products feel obvious.",
    deliverables: [
      "Product strategy",
      "Wireframing",
      "Interactive prototypes",
      "Design systems",
      "User experience optimization",
    ],
    benefits: [
      "Prototypes validated before engineering starts",
      "Token-based design systems that scale",
      "Accessibility and clarity as default settings",
    ],
    accent: "#35d6c4",
    cta: "Enquire about design",
  },
];

export const SERVICE_TITLES = SERVICES.map((s) => s.title);
