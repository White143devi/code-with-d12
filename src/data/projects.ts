export type FilterKey = "all" | "ai" | "web" | "saas" | "commerce" | "design" | "growth";

export type DemoKey = "nexora" | "velocity" | "orbit" | "estatiq" | "medora" | "growthpilot" | "flowstate";

export type Project = {
  slug: string;
  name: string;
  index: string;
  category: string;
  label: string;
  year: string;
  role: string;
  filters: FilterKey[];
  accent: string;
  accentSoft: string;
  image: string;
  concept: string;
  problem: string;
  solution: string;
  audience: string[];
  usp: string;
  uspShort: string;
  designPhilosophy: string;
  features: { title: string; desc: string }[];
  stack: { group: string; items: string[] }[];
  palette: { name: string; hex: string }[];
  motion: string[];
  demoKey: DemoKey;
  demoNote: string;
  interfaceNotes: { desktop: string; mobile: string };
};

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "ai", label: "AI & Automation" },
  { key: "web", label: "Web Development" },
  { key: "saas", label: "SaaS & Software" },
  { key: "commerce", label: "E-commerce" },
  { key: "design", label: "UI/UX & Product Design" },
  { key: "growth", label: "Digital Growth" },
];

export const PROJECTS: Project[] = [
  {
    slug: "nexora-ai",
    name: "NEXORA AI",
    index: "01",
    category: "AI Agent & Business Automation Platform",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Product concept, AI orchestration, interface design, front-end build",
    filters: ["ai", "saas"],
    accent: "#8b7dff",
    accentSoft: "rgba(139,125,255,0.16)",
    image: "/images/projects/nexora.svg",
    concept:
      "NEXORA AI is an intelligent business operating assistant: a single dark console where support conversations, lead qualification, email drafting, knowledge retrieval and multi-step workflows are handled by coordinated AI agents under human supervision.",
    problem:
      "Growing teams lose context across tools. Conversations happen in chat, customer history lives in a CRM, answers sit in documents nobody searches, and follow-up depends on someone remembering. Response times slip and qualified leads go cold.",
    solution:
      "A grounded agent layer sits on top of the existing stack. Every inbound message is classified, enriched with customer history, answered from the approved knowledge base, and — when a rule matches — pushed into a multi-step workflow with an audit trail and a human approval gate.",
    audience: [
      "SaaS support & success teams",
      "Founders handling inbound alone",
      "Agencies managing multiple client inboxes",
      "Operations leads automating repeat work",
    ],
    usp: "One intelligent system connecting conversations, customer intelligence and business workflows.",
    uspShort: "Conversations, customer data and workflows — joined by one agent layer.",
    designPhilosophy:
      "Dark, instrument-panel calm. Violet and electric blue signal machine thinking; orange is reserved for human decisions. Density is high but hierarchy is strict: one primary action per surface, everything else recedes.",
    features: [
      { title: "AI customer support", desc: "Grounded replies drafted from the knowledge base with confidence scoring and instant human takeover." },
      { title: "Automated lead qualification", desc: "Inbound enquiries scored on budget, urgency and fit, then routed to the right sequence." },
      { title: "Intelligent email assistance", desc: "Context-aware drafts that match brand tone, with variables pulled from the customer record." },
      { title: "Knowledge-base integration", desc: "Documents, FAQs and policies indexed with citation-backed answers." },
      { title: "Multi-step workflow automation", desc: "Visual chains of triggers, conditions and actions with approval gates." },
      { title: "Business analytics", desc: "Response time, deflection rate, pipeline influence and agent load in one view." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { group: "Intelligence", items: ["LLM orchestration", "Vector retrieval (RAG)", "Function calling", "Guardrail policies"] },
      { group: "Platform", items: ["PostgreSQL", "Event queue", "Webhook integrations", "Role-based access"] },
    ],
    palette: [
      { name: "Deep space", hex: "#07070d" },
      { name: "Neural violet", hex: "#8b7dff" },
      { name: "Signal blue", hex: "#3aa8ff" },
      { name: "Human orange", hex: "#ff5a1f" },
      { name: "Cool white", hex: "#eef0f6" },
    ],
    motion: [
      "Live neural mesh rendered on canvas, reacting to message throughput",
      "Typing indicator with token-by-token streamed reply",
      "Workflow nodes pulse as each automation step completes",
      "Glass panels shift on pointer parallax with reduced-motion fallback",
    ],
    demoKey: "nexora",
    demoNote:
      "The conversation below is a scripted demonstration. Replies are pre-authored examples of how a grounded agent could respond — no live model is called and no real customer data is used.",
    interfaceNotes: {
      desktop:
        "Three-column console: agent queue and customer context on the left, live conversation centre, workflow inspector and analytics on the right.",
      mobile: "Single-thread view with a bottom action bar for approve, escalate and hand-off.",
    },
  },
  {
    slug: "velocity-commerce",
    name: "VELOCITY COMMERCE",
    index: "02",
    category: "Premium E-commerce & Product Experience",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Commerce architecture, art direction, front-end build",
    filters: ["commerce", "web", "design"],
    accent: "#ff5a1f",
    accentSoft: "rgba(255,90,31,0.16)",
    image: "/images/projects/velocity.svg",
    concept:
      "VELOCITY is a luxury consumer-electronics storefront where the product is the hero: cinematic renders, editorial storytelling, comparison-led discovery and a friction-free cart and checkout demonstration.",
    problem:
      "Premium hardware gets sold on marketplaces that flatten brand identity. Specification tables replace storytelling, discovery is overwhelming, and checkout friction quietly kills high-value carts.",
    solution:
      "A layered shopping experience: an editorial product stage with variant switching, spec comparison and story blocks, a persistent mini-cart with quantity control, smart filtering by category and price, and a three-step checkout demonstration with clear progress and reassurance.",
    audience: [
      "Consumer electronics brands",
      "Luxury & lifestyle retailers",
      "DTC founders moving off marketplaces",
      "Merchandise teams needing editorial control",
    ],
    usp: "Turning product discovery into a premium, seamless shopping experience.",
    uspShort: "Editorial discovery, cinematic product stages, zero-friction checkout.",
    designPhilosophy:
      "Near-black editorial canvas, generous negative space, oversized serif-free display type and one warm accent. Photography leads, chrome recedes. Every transition is slow and confident — nothing bounces.",
    features: [
      { title: "Interactive product discovery", desc: "Filter by category, price band and finish with instant result counts." },
      { title: "Product detail pages", desc: "Variant switching, spec tables, story blocks and related pieces." },
      { title: "Shopping cart", desc: "Slide-out cart with quantity control, subtotal, shipping estimate and promo field." },
      { title: "Product filtering", desc: "Faceted navigation that keeps state in the URL for shareable collections." },
      { title: "Responsive checkout demonstration", desc: "Three-step flow with validation states and an order summary rail." },
      { title: "Product storytelling", desc: "Scroll-driven narrative sections that justify the premium." },
    ],
    stack: [
      { group: "Storefront", items: ["Next.js App Router", "React Server Components", "Tailwind CSS", "Framer Motion"] },
      { group: "Commerce", items: ["Cart state machine", "Variant modelling", "Stripe-style checkout flow", "Inventory API"] },
      { group: "Media", items: ["AVIF / WebP pipeline", "Responsive srcset", "Blur placeholders", "3D product viewer hooks"] },
    ],
    palette: [
      { name: "Obsidian", hex: "#0b0b0f" },
      { name: "Graphite", hex: "#1b1b22" },
      { name: "Velocity orange", hex: "#ff5a1f" },
      { name: "Champagne", hex: "#e7d9c6" },
      { name: "Chrome", hex: "#b9bcc6" },
    ],
    motion: [
      "Ken Burns breathing on the hero product render",
      "Cross-fade and slight scale shift when switching variants",
      "Cart drawer slides with spring physics; badge count pops",
      "Filter chips animate a shared layout transition on the grid",
    ],
    demoKey: "velocity",
    demoNote:
      "Products, prices and inventory shown are fictional demonstration data created for this showcase. No real store, payment processor or order is involved.",
    interfaceNotes: {
      desktop:
        "Split product stage: sticky media column on the left, scrolling narrative and purchase panel on the right, with a persistent cart rail.",
      mobile: "Full-bleed imagery, thumb-reachable variant selector and a sticky add-to-cart bar.",
    },
  },
  {
    slug: "orbit-finance",
    name: "ORBIT FINANCE",
    index: "03",
    category: "Fintech SaaS & Financial Intelligence",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Data visualisation design, dashboard engineering",
    filters: ["saas", "design"],
    accent: "#35d6c4",
    accentSoft: "rgba(53,214,196,0.16)",
    image: "/images/projects/orbit.svg",
    concept:
      "ORBIT is a next-generation financial management dashboard that turns raw ledger data into an understandable operating picture: cash position, revenue trends, expense structure, budgets and scenario reports.",
    problem:
      "Finance teams export spreadsheets, founders read bank feeds, and nobody can answer 'are we healthy?' without a day of analysis. Numbers exist; understanding does not.",
    solution:
      "A single graphite-and-emerald console with an animated cash-flow curve, category donut breakdown, budget variance bars, a searchable transaction ledger and exportable report views — all reading from the same reconciled dataset.",
    audience: [
      "SaaS finance & ops teams",
      "SMB owners without a CFO",
      "Accountants managing multiple clients",
      "Marketplace and agency operators",
    ],
    usp: "Making complex financial information understandable, actionable and accessible.",
    uspShort: "Complex finance rendered as a clear, decision-ready picture.",
    designPhilosophy:
      "Enterprise calm. Graphite surfaces, emerald for positive movement, muted clay for negative, no decorative colour. Tabular numerals, consistent 4px rhythm, and charts that reveal detail on hover rather than by default.",
    features: [
      { title: "Financial overview", desc: "Cash position, runway, inflow and outflow with period comparison." },
      { title: "Transaction management", desc: "Searchable, filterable ledger with category reassignment." },
      { title: "Expense tracking", desc: "Category breakdown with month-over-month deltas." },
      { title: "Budget analysis", desc: "Planned versus actual bars with variance thresholds." },
      { title: "Revenue dashboards", desc: "Recurring versus one-off revenue, top clients and growth rate." },
      { title: "Interactive financial reports", desc: "Switchable ranges, exportable views and shareable snapshots." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Hand-built SVG charts", "Tailwind CSS"] },
      { group: "Data", items: ["PostgreSQL", "Drizzle ORM", "Materialised rollups", "Date-range aggregation"] },
      { group: "Trust", items: ["Row-level security", "Audit logging", "Decimal-safe money handling", "CSV / PDF export"] },
    ],
    palette: [
      { name: "Slate void", hex: "#080b0c" },
      { name: "Graphite", hex: "#151a1c" },
      { name: "Emerald", hex: "#35d6c4" },
      { name: "Clay", hex: "#d98a6a" },
      { name: "Mint white", hex: "#e8f4f1" },
    ],
    motion: [
      "Cash-flow path draws itself on mount and on range change",
      "Donut segments sweep with staggered easing",
      "Counters tick to their final value using tabular numerals",
      "Table rows highlight and slide a leading emerald bar on hover",
    ],
    demoKey: "orbit",
    demoNote:
      "Every figure in this demo is simulated. Currency values, account names and transactions are invented for demonstration and do not represent any real business.",
    interfaceNotes: {
      desktop:
        "Persistent left rail with account switcher, KPI strip across the top, hero chart with a two-column supporting grid below.",
      mobile: "Stacked KPI cards, horizontally scrollable chart and an accordion ledger.",
    },
  },
  {
    slug: "estatiq",
    name: "ESTATIQ",
    index: "04",
    category: "Real Estate Digital Platform",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Brand interface, search UX, front-end build",
    filters: ["web", "design"],
    accent: "#e7c9a3",
    accentSoft: "rgba(231,201,163,0.16)",
    image: "/images/projects/estatiq.svg",
    concept:
      "ESTATIQ is an international luxury property discovery platform: architectural photography, minimal editorial layouts, precise filters and an enquiry path that feels like a private viewing rather than a form.",
    problem:
      "Property portals are noisy. Identical card grids, aggressive badges and cluttered filters make high-value listings feel commodity — and serious buyers leave without enquiring.",
    solution:
      "A restrained discovery experience with cinematic imagery, a filter bar for location, type, beds and price, immersive listing detail views with gallery, amenities and a location plot, plus a short agent enquiry that confirms instantly.",
    audience: [
      "Luxury developers & brokers",
      "International relocation buyers",
      "Boutique real estate agencies",
      "Holiday-rental portfolio owners",
    ],
    usp: "Transforming property discovery into an immersive digital experience.",
    uspShort: "Architectural imagery and editorial calm applied to property search.",
    designPhilosophy:
      "Warm sand on charcoal, thin rules, wide letter-spaced labels and photography given room to breathe. Interactions are quiet: slow image cross-fades, gentle scale, no coloured badges.",
    features: [
      { title: "Property discovery", desc: "Curated grid with save-for-later and instant result feedback." },
      { title: "Interactive listing cards", desc: "Hover previews, price, location and key specs revealed progressively." },
      { title: "Advanced search filters", desc: "Type, bedrooms, price band and view — combined without page reloads." },
      { title: "Property detail pages", desc: "Gallery, description, amenities, floor area and agent card." },
      { title: "Location visualisation", desc: "Stylised plot map with pins that sync to the listing panel." },
      { title: "Enquiry & agent contact", desc: "Short request form with viewing preference and instant confirmation." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "React", "Tailwind CSS", "Framer Motion"] },
      { group: "Search", items: ["Faceted filtering", "Debounced query state", "Geospatial queries", "Saved searches"] },
      { group: "Media", items: ["Responsive image sets", "AVIF / WebP", "Lazy gallery loading", "Dominant-colour placeholders"] },
    ],
    palette: [
      { name: "Charcoal night", hex: "#0c0b0a" },
      { name: "Stone", hex: "#2a2724" },
      { name: "Sand", hex: "#e7c9a3" },
      { name: "Amber light", hex: "#ffb877" },
      { name: "Bone", hex: "#f5f1ea" },
    ],
    motion: [
      "Cinematic cross-dissolve between gallery images",
      "Listing cards lift and reveal a sand rule on hover",
      "Map pins scale with a soft ring when a listing is focused",
      "Detail panel slides up as a full-height sheet on mobile",
    ],
    demoKey: "estatiq",
    demoNote:
      "Listings, addresses, prices and agent profiles are fictional. Imagery is generated for demonstration; no real property is marketed here.",
    interfaceNotes: {
      desktop: "Full-width filter rail above a two-column mosaic grid, with a sticky map panel on detail views.",
      mobile: "Horizontal filter chips, single-column cards and a bottom-sheet detail view with swipe gallery.",
    },
  },
  {
    slug: "medora-care",
    name: "MEDORA CARE",
    index: "05",
    category: "Healthcare & Appointment Management",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Service design, accessibility, booking flow engineering",
    filters: ["saas", "web"],
    accent: "#7fc8b8",
    accentSoft: "rgba(127,200,184,0.16)",
    image: "/images/projects/medora.svg",
    concept:
      "MEDORA is a modern healthcare booking and patient engagement platform: department selection, practitioner discovery, slot-based appointment booking, confirmation and a patient dashboard for upcoming visits.",
    problem:
      "Clinic booking still runs on phone calls. Patients wait on hold, receptionists double-book, and there is no reliable record of what was promised or when.",
    solution:
      "A calm four-step booking path — department, practitioner, date and slot, confirmation — with a patient dashboard showing upcoming appointments, preparation notes and rescheduling. Every state is explicit and reversible.",
    audience: [
      "Private clinics & polyclinics",
      "Specialist practices",
      "Diagnostic centres",
      "Telehealth providers",
    ],
    usp: "Making healthcare discovery and appointment management simpler and more accessible.",
    uspShort: "From 'who should I see?' to a confirmed slot in four calm steps.",
    designPhilosophy:
      "Soft neutral palette, large touch targets, high contrast type and zero dark patterns. Language is plain and reassuring; nothing is hidden behind an icon without a label. Built to WCAG-minded contrast and focus states.",
    features: [
      { title: "Doctor discovery", desc: "Practitioner cards with specialty, languages, rating and next availability." },
      { title: "Appointment booking", desc: "Date and slot selection with live availability and conflict prevention." },
      { title: "Department selection", desc: "Guided first step so patients are routed to the right specialty." },
      { title: "Patient dashboard", desc: "Upcoming and past visits, preparation notes and documents." },
      { title: "Booking confirmation", desc: "Reference code, calendar-ready summary and clear next steps." },
      { title: "Appointment management", desc: "Reschedule or cancel with policy messaging and rebooking suggestions." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Tailwind CSS", "Accessible components"] },
      { group: "Scheduling", items: ["Slot engine", "Timezone handling", "Conflict detection", "Reminder jobs"] },
      { group: "Data", items: ["PostgreSQL", "Drizzle ORM", "Encrypted patient fields", "Role-based views"] },
    ],
    palette: [
      { name: "Clinical white", hex: "#f7f5f2" },
      { name: "Soft sand", hex: "#ece5dc" },
      { name: "Care teal", hex: "#7fc8b8" },
      { name: "Ink", hex: "#1d2321" },
      { name: "Alert clay", hex: "#d98a6a" },
    ],
    motion: [
      "Step transitions slide with a shared progress indicator",
      "Selected slots scale gently and lock with a check draw",
      "Confirmation card unfolds and reveals the reference code",
      "Skeleton placeholders shimmer while availability resolves",
    ],
    demoKey: "medora",
    demoNote:
      "Practitioner names, profiles and availability are fictional demonstration data. No medical advice, diagnosis or real appointment is offered.",
    interfaceNotes: {
      desktop: "Left department rail, central practitioner list, right booking summary that stays visible throughout.",
      mobile: "One decision per screen with a persistent footer action and a back-safe step history.",
    },
  },
  {
    slug: "growthpilot",
    name: "GROWTHPILOT",
    index: "06",
    category: "Digital Marketing & Business Intelligence",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Analytics design, dashboard engineering, motion system",
    filters: ["growth", "ai"],
    accent: "#ff5a1f",
    accentSoft: "rgba(255,90,31,0.16)",
    image: "/images/projects/growthpilot.svg",
    concept:
      "GROWTHPILOT is an integrated marketing performance console: campaign analytics, channel breakdowns, lead funnel visualisation, conversion tracking and content planning in one orange-and-graphite workspace.",
    problem:
      "Marketing data lives in five dashboards that disagree. Teams report activity instead of outcomes, and nobody can trace a post to a pipeline opportunity.",
    solution:
      "A unified model where every campaign carries cost, sessions, leads and revenue, visualised through animated bars, a stage funnel and channel contribution — with a content calendar that links planned work to expected outcome.",
    audience: [
      "In-house growth teams",
      "Performance agencies",
      "B2B marketing leads",
      "Founders running their own acquisition",
    ],
    usp: "Connecting marketing intelligence, audience insights and business growth into one experience.",
    uspShort: "From spend to pipeline, traced in a single animated view.",
    designPhilosophy:
      "Graphite canvas, orange for anything the team controls, cool grey for context. Charts are drawn, not pasted — every bar animates from its baseline so change reads as movement, and dense tables stay scannable with strict alignment.",
    features: [
      { title: "Campaign performance", desc: "Spend, sessions, leads, conversion rate and ROAS per campaign." },
      { title: "Social media analytics", desc: "Channel growth, engagement and best-performing formats." },
      { title: "Lead funnel visualisation", desc: "Stage-by-stage flow with drop-off percentages." },
      { title: "Conversion tracking", desc: "Goal completion with source attribution and trend deltas." },
      { title: "Content planning", desc: "Calendar of planned pieces tied to campaign and expected outcome." },
      { title: "Performance reports", desc: "Range switching, channel toggles and exportable summaries." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Custom SVG charts", "Framer Motion"] },
      { group: "Data", items: ["PostgreSQL", "Drizzle ORM", "ETL connectors", "Attribution modelling"] },
      { group: "Intelligence", items: ["Anomaly flags", "Forecast bands", "Automated weekly digests"] },
    ],
    palette: [
      { name: "Graphite base", hex: "#101014" },
      { name: "Panel", hex: "#191920" },
      { name: "Signal orange", hex: "#ff5a1f" },
      { name: "Amber", hex: "#ffb877" },
      { name: "Cool grey", hex: "#9aa0ac" },
    ],
    motion: [
      "Bars grow from baseline with staggered delays on range change",
      "Funnel stages contract smoothly as drop-off updates",
      "Animated flow line traces spend → lead → revenue",
      "KPI deltas count up and flash amber when a threshold trips",
    ],
    demoKey: "growthpilot",
    demoNote:
      "All campaign numbers are simulated for demonstration. No real advertising account, client or result is represented or implied.",
    interfaceNotes: {
      desktop: "Command bar on top, KPI strip, hero chart with a channel table and funnel side by side.",
      mobile: "Vertically stacked KPI cards, swipeable chart tabs and a condensed funnel.",
    },
  },
  {
    slug: "flowstate-crm",
    name: "FLOWSTATE CRM",
    index: "07",
    category: "Custom CRM & Workflow Automation",
    label: "Concept Project · Demo Experience",
    year: "2025",
    role: "Systems design, interaction engineering, automation modelling",
    filters: ["saas", "ai", "growth"],
    accent: "#ff8a3d",
    accentSoft: "rgba(255,138,61,0.16)",
    image: "/images/projects/flowstate.svg",
    concept:
      "FLOWSTATE is an intelligent business relationship management platform: a drag-driven sales pipeline, contact records, task assignment, automated follow-up rules, email integration and operational reporting in one premium productivity UI.",
    problem:
      "Off-the-shelf CRMs force teams into someone else's process. Deals are updated late, follow-ups depend on memory, and managers cannot see where revenue is actually stuck.",
    solution:
      "A configurable kanban pipeline with value-weighted stages, drag-to-advance that fires automation rules, contact timelines with email threads, assigned tasks and a reporting layer that reads pipeline movement directly.",
    audience: [
      "Sales teams of 3–50",
      "Agencies tracking retainers and proposals",
      "Consultants managing a personal pipeline",
      "Operations leads standardising follow-up",
    ],
    usp: "Bringing leads, relationships, workflows and business operations together in one intelligent system.",
    uspShort: "A pipeline your team actually keeps current — because it updates itself.",
    designPhilosophy:
      "Productivity-tool clarity: dense but legible, keyboard-aware, with colour used only for state. Drag feedback is physical — cards tilt, columns highlight, and drop zones expand before release.",
    features: [
      { title: "Lead management", desc: "Capture, enrich and score leads before they enter the pipeline." },
      { title: "Sales pipeline", desc: "Drag-and-drop kanban with value-weighted stages and forecasts." },
      { title: "Contact management", desc: "Unified records with interaction timelines and ownership." },
      { title: "Task assignment", desc: "Due dates, assignees and completion state linked to the deal." },
      { title: "Automated follow-ups", desc: "Rule builder: when a card sits idle, send, remind or escalate." },
      { title: "Business reporting", desc: "Win rate, cycle time, stage ageing and pipeline coverage." },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "HTML5 drag & drop", "Tailwind CSS"] },
      { group: "Platform", items: ["PostgreSQL", "Drizzle ORM", "Optimistic updates", "Realtime subscriptions"] },
      { group: "Automation", items: ["Rule engine", "Scheduled jobs", "Email provider API", "Webhook actions"] },
    ],
    palette: [
      { name: "Ink", hex: "#0a0a0e" },
      { name: "Panel graphite", hex: "#16161d" },
      { name: "Flow orange", hex: "#ff8a3d" },
      { name: "Success mint", hex: "#35d6c4" },
      { name: "Cool steel", hex: "#8b90a0" },
    ],
    motion: [
      "Cards tilt and lift while dragging; drop zones expand to receive",
      "Stage totals animate when a deal moves",
      "Automation rules flash along the timeline when they fire",
      "Activity feed items slide in from the top with a soft fade",
    ],
    demoKey: "flowstate",
    demoNote:
      "Deals, contacts and values are invented for this demonstration. Drag cards between stages to see pipeline totals and automation rules respond.",
    interfaceNotes: {
      desktop: "Horizontal board with collapsible stage columns, right-side deal inspector and a bottom automation strip.",
      mobile: "Stage-grouped vertical list with swipe-to-advance and a compact deal sheet.",
    },
  },
];

export const PROJECT_CATEGORIES = Array.from(new Set(PROJECTS.map((p) => p.category)));

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function adjacentProjects(slug: string) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return { prev, next };
}
