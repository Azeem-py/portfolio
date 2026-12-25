export const PROFILE = {
  name: "Azeem Sanusi",
  role: "Backend & Platform Engineer",
  email: "bljazeem@gmail.com",
  phone: "+234 703 348 6488",
  phoneHref: "tel:+2347033486488",
  whatsapp: "https://wa.me/2347033486488",
  location: "Nigeria · Remote · GMT+1",
  resumeUrl: "/Azeem_Sanusi_resume.pdf",
  mailto: "mailto:bljazeem@gmail.com?subject=Project%20enquiry",
  github: "https://github.com/azeem-py",
  githubLabel: "azeem-py",
  linkedin: "https://linkedin.com/in/sanusi-azeem",
  linkedinLabel: "sanusi-azeem",
};

export const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const STATS = [
  { number: 6000, decimals: 0, suffix: "+", label: "REST endpoints shipped" },
  { number: 16, decimals: 0, suffix: "", label: "Products owned end to end" },
  { number: 0, decimals: 0, suffix: "", label: "Double-spend incidents in production" },
  { number: 99.9, decimals: 1, suffix: "%", label: "Uptime across 50k+ monthly requests" },
];

export const PRODUCTS = [
  "Central Hub Solution",
  "Vemtap",
  "Listank",
  "FundOrDonate",
  "MCOM Mall",
  "247GBS",
];

export const FEATURED_PROJECTS = [
  {
    id: "central-hub-solution",
    index: "01",
    title: "Central Hub Solution",
    category: "Identity · Wallet · Billing",
    status: "Live in production",
    tagline:
      "One login, wallet and billing hub behind nine products, plus the marketplace that pays the people who deliver the work.",
    metrics: [
      { value: "639", label: "REST endpoints" },
      { value: "144", label: "Data models" },
      { value: "9", label: "Products integrated" },
    ],
    problem:
      "Every product had its own accounts, billing and view of the customer. Each new product rebuilt login and payments from scratch.",
    built:
      "One OAuth2 identity, a double-entry GBP wallet, memberships and access passes, a signed partner API and an escrow-backed task marketplace.",
    outcome:
      "New products plug into auth and billing in days instead of weeks, with zero double-spend incidents in production.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Stripe"],
    demo: "https://centralhubsolution.com",
  },
  {
    id: "vemtap",
    index: "02",
    title: "Vemtap",
    category: "Loyalty · QR / NFC · POS",
    status: "Live in production",
    tagline:
      "Tap-to-earn engagement and an offline-first POS that keeps taking orders when the internet drops.",
    metrics: [
      { value: "1,326", label: "REST endpoints" },
      { value: "251", label: "Test files" },
      { value: "<10 ms", label: "Nearby-branch lookup" },
    ],
    problem:
      "Venues wanted QR and NFC check-ins, offers and orders, but staff work on tablets with unreliable connectivity.",
    built:
      "A production platform with tap-to-earn rewards, PostGIS branch discovery, live staff messaging and a sync-safe offline POS.",
    outcome:
      "Offline sync removed a whole class of duplicate-order bugs, and nearby-branch lookups stay under 10 ms.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "PostGIS", "Redis", "Socket.IO"],
    demo: "https://vemtap.com",
  },
  {
    id: "listank",
    index: "03",
    title: "Listank",
    category: "Workforce · Attendance · API",
    status: "Live in production",
    tagline:
      "Multi-tenant attendance and workforce management with a scoped developer API, built end to end.",
    metrics: [
      { value: "365", label: "REST endpoints" },
      { value: "72", label: "Data models" },
      { value: "33", label: "API scopes" },
    ],
    problem:
      "Organisations tracked attendance and shifts on paper or spreadsheets, with no safe way to separate branches and departments.",
    built:
      "Isolated workspaces, geofenced and device-bound attendance, schedules, reports, subscriptions and a 132-operation API with signed webhooks.",
    outcome:
      "Every organisation runs in its own workspace with self-service billing, and partners integrate through 33 fine-grained scopes.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "TypeScript", "Turborepo"],
    demo: "https://listank.qrthrive.com",
  },
  {
    id: "247gbs-affiliates",
    index: "04",
    title: "247GBS Affiliates",
    category: "Marketplace · Escrow · Fintech",
    status: "Live in production",
    tagline:
      "A work marketplace that takes a task from request and quote to reviewed delivery and escrow payout.",
    metrics: [
      { value: "139", label: "REST endpoints" },
      { value: "21", label: "Data models" },
      { value: "14", label: "Test files" },
    ],
    problem:
      "Account managers ran hundreds of micro-tasks across chat and spreadsheets. Nobody knew who was eligible, what was delivered or what was paid.",
    built:
      "A full-stack platform with onboarding, quizzes, quoting, delegation, mandatory decline reasons, deliverable review and wallet earnings synced from Central Hub Solution.",
    outcome:
      "The whole task lifecycle runs in one place, with eligibility enforced in code and every amount held in integer pence.",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Zustand"],
    demo: "https://247gbsaffiliates.centralhubsolution.com",
  },
  {
    id: "landmaka",
    index: "05",
    title: "Landmaka",
    category: "Logistics · Partner API",
    status: "Production build",
    tagline:
      "Delivery software built around the last 50 metres, where pins stop being useful and directions actually matter.",
    metrics: [
      { value: "99", label: "REST endpoints" },
      { value: "3", label: "Calls to integrate" },
      { value: "19", label: "Test files" },
    ],
    problem:
      "Riders lose time circling estates because a pin is not an address. Dispatchers guess stop order, and proof of delivery is a phone call.",
    built:
      "Structured location capture, route optimisation for 5–12 stops, a rider cockpit, signed proof of delivery and scoped partner API keys.",
    outcome:
      "Merchants keep their existing dispatch stack and integrate in three calls, with an auditable record of every delivery.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "TypeScript", "Resend"],
    demo: null,
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "MCOM Mall",
    category: "Commerce · Loyalty",
    blurb:
      "A multi-vendor marketplace where vouchers, gift cards, points and cash settle through one wallet.",
    metric: "823 endpoints",
    demo: "https://mcommall.centralhubsolution.com",
  },
  {
    title: "FundOrDonate",
    category: "Community · Payments",
    blurb:
      "A UK community funding platform connecting donors to campaigns on local high streets.",
    metric: "229 endpoints",
    demo: "https://fundordonate.centralhubsolution.com",
  },
  {
    title: "247GBS Groups",
    category: "Community · SaaS",
    blurb:
      "Private groups, circles and chat for local businesses, on one shared identity.",
    metric: "208 endpoints",
    demo: "https://247gbsgroups.centralhubsolution.com",
  },
  {
    title: "MCOM Rewards",
    category: "Loyalty · Fintech",
    blurb:
      "Loyalty, points and wallet top-ups across Stripe, PayPal and MCOM Pay.",
    metric: "515 endpoints",
    demo: "https://mcomreward.centralhubsolution.com",
  },
  {
    title: "247GBS Audit",
    category: "Audit · Recommendations",
    blurb:
      "Turns unused stock and empty capacity into rewards customers can claim.",
    metric: "123 endpoints",
    demo: "https://247gbsaudit.centralhubsolution.com",
  },
  {
    title: "Vemtap Affiliate",
    category: "Field sales · Fintech",
    blurb:
      "Field agents map local businesses, move leads through a pipeline and earn Paystack commissions.",
    metric: "297 endpoints",
    demo: "https://affiliate.vemtap.com",
  },
  {
    title: "Sought",
    category: "Hiring marketplace",
    blurb:
      "Contract hiring with receipts: every match explains why it was chosen.",
    metric: "93 endpoints",
    demo: null,
  },
  {
    title: "IssueFlow",
    category: "Developer tools",
    blurb:
      "A multi-tenant issue tracker built solo in two weeks. Live and open source.",
    metric: "Built in 2 weeks",
    demo: "https://issuefloww.vercel.app/",
  },
  {
    title: "MCOM Spin",
    category: "Gamified loyalty",
    blurb:
      "Spin-to-win campaigns with real prize inventory, wallets and leaderboards.",
    metric: "333 endpoints",
    demo: "https://mcomspin.centralhubsolution.com",
  },
  {
    title: "MCOM VCard",
    category: "Digital identity",
    blurb:
      "Digital business cards and eCards with QR sharing, templates and scan tracking.",
    metric: "649 endpoints",
    demo: "https://mcomvcard.centralhubsolution.com",
  },
  {
    title: "MCOM QLink",
    category: "Local advertising",
    blurb:
      "Turns shopfront QR and NFC tags into a rotating network of local offers.",
    metric: "160 endpoints",
    demo: "https://mcomqlink.centralhubsolution.com",
  },
  {
    title: "QR Thrive",
    category: "Growth · QR",
    blurb:
      "Dynamic QR codes with regional pricing, lead forms and edge-cached redirects.",
    metric: "95 endpoints",
    demo: "https://qrthrive.com",
  },
  {
    title: "247GBS Rewards Console",
    category: "Internal tools",
    blurb:
      "A super-admin view of one customer across every campaign they touch.",
    metric: "106 endpoints",
    demo: "https://247gbsrewards.centralhubsolution.com",
  },
  {
    title: "Selogs",
    category: "Security · PWA",
    blurb:
      "A multi-tenant vehicle entry and security log for gates, devices and guard shifts.",
    metric: "84 endpoints",
    demo: "https://se.qrthrive.com",
  },
  {
    title: "Logos (CampusConnect)",
    category: "EdTech · Open source",
    blurb:
      "An open-source social learning platform with recommendations and offline study.",
    metric: "133 endpoints",
    demo: "https://logos.devazeem.cv/feed",
  },
  {
    title: "OurLoop",
    category: "Consumer · PWA",
    blurb:
      "A private space for couples: chat, shared memories, a diary and small games.",
    metric: "10 data models",
    demo: null,
  },
  {
    title: "ByteLog",
    category: "Systems · Rust",
    blurb:
      "Privacy-first computer usage analytics in Rust. Every metric stays on your machine.",
    metric: "Local only",
    demo: null,
  },
  {
    title: "WooManager",
    category: "Client work · ERP",
    blurb:
      "ERP sync that cut stockout mismatches by 95% for a WooCommerce retailer.",
    metric: "10,000+ items synced",
    demo: null,
  },
  {
    title: "Vemtap FOS",
    category: "Fintech · Planning",
    blurb:
      "Budgets, expenses, P&L and cashflow planning inside the Vemtap workspace.",
    metric: "Live on Vemtap",
    demo: "https://fos.vemtap.com",
  },
  {
    title: "Harvite",
    category: "Community · SaaS",
    blurb:
      "Membership, events, forms and payments for churches, ministries and NGOs.",
    metric: "Multi-tenant",
    demo: "https://ev.qrthrive.com",
  },
  {
    title: "Loan Sim",
    category: "Fintech · Simulation",
    blurb:
      "A simulated Nigerian lending backend with double-entry money and fake rails.",
    metric: "36 tests",
    demo: null,
  },
  {
    title: "ABOI NGO",
    category: "Nonprofit · CMS",
    blurb:
      "A multilingual NGO site with donations, a Waqf endowment and a full CMS.",
    metric: "EN / FR / AR",
    demo: null,
  },
  {
    title: "AffiliateBase Pro",
    category: "Affiliate · Fintech",
    blurb:
      "Multi-level affiliate payouts with NUBAN KYC and scheduled Paystack batches.",
    metric: "257 endpoints",
    demo: null,
  },
];

export const FACTS = [
  { label: "Based in", value: "Nigeria · Remote (GMT+1)" },
  { label: "Current role", value: "Lead Backend Developer, Synergify" },
  { label: "Education", value: "B.Sc. Statistics, University of Ilorin" },
  { label: "Open to", value: "Senior backend roles and select projects" },
];

export const PRINCIPLES = [
  {
    number: "01",
    title: "Understand first",
    text: "I start with how the business actually runs, then shape the data model around it.",
  },
  {
    number: "02",
    title: "Plan for failure",
    text: "Money paths, permissions and edge cases get decided before the first endpoint ships.",
  },
  {
    number: "03",
    title: "Stay through launch",
    text: "Migrations, monitoring and production support are part of the work, not an afterthought.",
  },
];

export const EXPERIENCE = [
  {
    period: "Sep 2024 – Present",
    mode: "Remote",
    role: "Lead Backend Developer",
    company: "Synergify",
    summary:
      "I own backend delivery for 16 products across the MCOM ecosystem and the 247GBS product line: 6,000+ REST endpoints, 2,500+ commits and 99.9% uptime across 50,000+ monthly requests.",
    highlights: [
      "Built Central Hub Solution, the identity, wallet and billing hub shared by nine products, with a double-entry ledger and zero double-spend incidents in production.",
      "Shipped Vemtap, Listank, FundOrDonate, MCOM Mall, Rewards and more across payments, loyalty and multi-tenant SaaS.",
      "Cut new-product integration from weeks to days, and cut admin user drill-down time by about 30×.",
    ],
  },
  {
    period: "2023 – Present",
    mode: "Remote",
    role: "Independent Product Engineer",
    company: "Client and personal products",
    summary:
      "I design and ship products end to end for clients and for myself, from the data model and API to the interface people use every day.",
    highlights: [
      "Landmaka: last-mile delivery with structured locations, route optimisation and signed proof of delivery.",
      "Sought: contract hiring with deterministic, explainable matching. IssueFlow: a multi-tenant issue tracker built solo in two weeks.",
      "WooManager: ERP sync for 10,000+ inventory items, cutting stockout mismatches by 95%.",
    ],
  },
  {
    period: "Education",
    mode: "",
    role: "B.Sc. Statistics",
    company: "University of Ilorin",
    summary:
      "Statistical inference, probability modelling and machine learning. My final-year project was a hybrid recommendation engine with 86% accuracy.",
    highlights: [],
  },
];

export const TOOLKIT = [
  {
    label: "Backend",
    items: ["NestJS", "Node.js", "TypeScript", "Express", "REST / OpenAPI"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "PostGIS", "Prisma", "TypeORM", "Redis"],
  },
  {
    label: "Messaging",
    items: ["BullMQ", "RabbitMQ", "Socket.IO", "Webhooks"],
  },
  {
    label: "Payments & security",
    items: ["MCOM Pay", "Stripe", "PayPal", "Paystack", "OAuth2 / SSO", "RBAC", "2FA"],
  },
  {
    label: "Delivery",
    items: ["Docker", "GitHub Actions", "Jest", "Vitest", "Playwright", "React", "Next.js"],
  },
];
