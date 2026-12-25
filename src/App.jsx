import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  MessageCircle,
  Sun,
  Moon,
  Cpu,
  Command,
  Search,
  X,
  Terminal as TerminalIcon,
  Gamepad2,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  ShieldCheck,
  ExternalLink,
  Code2,
  Server,
  Database,
  CreditCard,
  Zap,
  Sparkles,
  Phone,
  MapPin
} from 'lucide-react';

// --- Configuration & Resume Data ---

const CONFIG = {
  name: "AZEEM SANUSI",
  role: "BACKEND & PLATFORM ENGINEER",
  subRole: "NestJS · TypeScript · PostgreSQL · Payments & Multi-Tenant Systems",
  email: "bljazeem@gmail.com",
  phone: "+234 703 348 6488",
  phoneRaw: "+2347033486488",
  location: "Nigeria · Remote · GMT+1",
  resumeUrl: "/Azeem_Sanusi_resume.pdf",
  avatarUrl: "/my-head.png",
  social: {
    github: "https://github.com/azeem-py",
    githubLabel: "github.com/azeem-py",
    linkedin: "https://linkedin.com/in/sanusi-azeem",
    linkedinLabel: "linkedin.com/in/sanusi-azeem",
    whatsapp: "https://wa.me/2347033486488",
    email: "mailto:bljazeem@gmail.com"
  }
};

const METRIC_BADGES = [
  { label: "PRODUCTION_PLATFORMS", value: "20+", sub: "Shipped end-to-end" },
  { label: "REST_ENDPOINTS", value: "6,000+", sub: "Designed & maintained" },
  { label: "DOUBLE_SPENDS", value: "0", sub: "Across live payment flows" },
  { label: "REMOTE_OVERLAP", value: "4–9h", sub: "US/EU · GMT+1" }
];

const SECTIONS = {
  about: "Most of my work starts with a mess: five products with five logins, payouts running on spreadsheets, or a checkout that occasionally charges someone twice. I turn that into one system with clear rules, an auditable ledger and failure states that tell the truth. At Synergify I lead backend delivery across the MCOM ecosystem and the 247GBS product line: Central Hub Solution, Vemtap, the affiliate work marketplace, the commerce and loyalty suite, Groups, Audit and Listank. That work covers 16 products and 6,000+ REST endpoints, and I stay through production: migrations, monitoring, the edge cases and the 2 a.m. payout that must never run twice.",
  skills: [
    {
      category: "Backend & Architecture",
      icon: Server,
      skills: ["NestJS", "Node.js", "Express", "REST API Design", "Swagger / OpenAPI", "Microservices", "System Architecture"]
    },
    {
      category: "Databases & ORM",
      icon: Database,
      skills: ["PostgreSQL (incl. PostGIS)", "TypeORM", "Prisma", "Redis (Caching / PubSub)", "SQL Indexing & Optimization"]
    },
    {
      category: "Payments & Fintech",
      icon: CreditCard,
      skills: ["MCOM Pay", "Paystack (KYC & Payouts)", "Stripe (Webhooks/Subs)", "PayPal", "Double-Entry Ledgers", "Idempotency & Concurrency Guards"]
    },
    {
      category: "Real-Time & Distributed",
      icon: Zap,
      skills: ["Socket.io", "BullMQ (Job Queues)", "RabbitMQ", "Cron Schedulers", "Event-Driven Flows", "Concurrency Locks"]
    },
    {
      category: "Auth & Security",
      icon: ShieldCheck,
      skills: ["JWT & Refresh Tokens", "OAuth2 / HMAC-SHA256 SSO", "RBAC / 2FA", "Google OAuth & Passport", "Rate Limiting"]
    },
    {
      category: "Full-Stack & Delivery",
      icon: Code2,
      skills: ["React / Next.js", "Tailwind CSS", "Docker", "Turborepo", "GitHub Actions", "Jest / Supertest / Playwright"]
    }
  ]
};

const EXPERIENCES = [
  {
    role: "Lead Backend Developer",
    company: "Synergify",
    type: "Remote",
    period: "Sep 2024 – Present",
    summary: "Lead backend owner for the MCOM ecosystem and 247GBS product line: identity, wallet and billing behind nine products, the affiliate work marketplace, commerce and loyalty, and the newer Groups, Audit and Listank products.",
    highlights: [
      "Cut new-product integration from weeks to days with Central Hub Solution (639 endpoints, 144 Prisma models): one OAuth2 identity, double-entry GBP wallet, membership/access-pass catalogue and signed partner API shared by nine products.",
      "Eliminated double payments on retries by moving top-ups, MCOM Pay charges, escrow payouts, refunds and referral commissions onto a double-entry ledger with idempotency keys, holds and Redis/database locks; zero double-spend incidents in production.",
      "Shipped Vemtap (1,326 endpoints, 211 entities, 251 test files) for QR/NFC engagement and offline-first POS; PostGIS nearby-branch lookup stays under 10 ms and replay-safe sync removed duplicate orders.",
      "Shipped the commerce and loyalty suite: MCOM Mall (823 endpoints, 199 entities), Rewards (515/91), Spin (333/99), VCard (649/102) and Links (160/36), with atomic redemption, plan quotas, access passes and OTP-guarded gift-card, voucher and coupon checkout.",
      "Built the 247GBS Affiliates work marketplace (139 endpoints) and Vemtap Affiliate System (297 endpoints, 58 models, 53 test files): quoting, delegation, review and escrow payouts on one side; field market mapping, lead funnel, KYC, WhatsApp/SMS follow-ups and Paystack commissions on the other.",
      "Built 247GBS Groups (208 endpoints, 35 models), 247GBS Audit (123 endpoints, 19 test files), 247GBS Rewards Console (106 endpoints) and Listank (365 endpoints, 72 models, 132-operation scoped API with 33 scopes and signed webhooks).",
      "Hardened reward lifecycle across FundOrDonate (229 endpoints, 35 models), Mall and Rewards; shipped admin-controlled dashboard navigation access across five products and cut admin user drill-down time ~30×; added UK postcode → city/borough/high-street/local-mall resolution."
    ]
  },
  {
    role: "Independent Product Engineer",
    company: "Client & Personal Products",
    type: "Remote",
    period: "2023 – Present",
    summary: "Design and ship products end to end for clients and for myself, from the data model and API to the dashboard someone actually uses every day.",
    highlights: [
      "Landmaka: logistics platform for last-50-metre delivery (99 endpoints, 19 models, 19 test files) with structured location capture, route optimisation, proof of delivery and a 3-call partner API, so merchants keep their existing dispatch stack.",
      "Sought: two-sided contract hiring marketplace (93 endpoints, 23 models, 9 test files) with deterministic matching; every score carries per-dimension reasons and a plain-English rationale instead of a black-box rank.",
      "IssueFlow: multi-tenant issue tracker built solo in ~2 weeks (41 endpoints, 10 models, 2026) with strict tenant isolation, offline PWA support and Web Push; live and open source.",
      "WooManager / AffiliateBase / Yurshorpe: ERP sync for 10,000+ inventory items (95% fewer stockout mismatches), bulk ingestion of 5,000+ records in under 3s, and real-time buyer-seller messaging for 2,000+ users.",
      "Logos (CampusConnect): social learning platform with 133 endpoints, 30 Prisma models and 14 test files, TF-IDF recommendations, Redis caching and offline PWA; OurLoop: Next.js 16 couple app with real-time chat, voice notes, camera memories, mini-games, Google OAuth, PWA and Web Push."
    ]
  },
  {
    role: "B.Sc. in Statistics",
    company: "University of Ilorin",
    type: "Degree",
    summary: "Statistical inference, probability modeling, time series analysis, and machine learning applications.",
    highlights: [
      "Final-Year Project: Built a hybrid recommendation engine with TF-IDF and collaborative filtering, achieving 86% recommendation accuracy on test datasets."
    ]
  }
];

const PROJECTS = [
  {
    id: "central-hub-solution",
    featured: true,
    title: "CENTRAL_HUB_SOLUTION",
    category: "PRODUCTION_SAAS",
    tagline: "One login, wallet and billing hub for nine products, plus the marketplace that pays the people who deliver the work.",
    problem: "Every MCOM product had its own accounts, its own billing and no shared view of what a business owned. Support had to stitch answers together across apps, and every new product rebuilt login and payments from scratch.",
    description: "I built Central Hub Solution as the source of truth: one OAuth2 login, one double-entry GBP wallet, membership plans and access passes, a signed partner API, and the MCOM Pay ledger behind charges, holds, refunds and payouts. It also runs the affiliate work marketplace where businesses submit service requests, account managers quote and delegate tasks, and affiliates get paid from escrow, plus local affiliate offers that pay points for tracked link clicks.",
    outcome: "Nine products now share one identity and one balance. A new product plugs into auth and billing in days instead of weeks, and retries cannot pay a task or charge a card twice.",
    metricBadges: [
      "639 REST Endpoints",
      "144 Prisma Models",
      "9 Products Integrated",
      "Double-Entry Wallet Ledger"
    ],
    architectureSpecs: [
      "One identity everywhere: OAuth2 SSO, short-lived JWTs and per-app signed service tokens; users and businesses are provisioned just in time on first visit.",
      "Money you can audit: GBP wallet balances, MCOM Pay charges, holds, refunds, escrow payouts and referral commissions all post to a double-entry ledger with idempotency keys.",
      "Commercial rules as code: per-tier task quotas, white-label access, partner grants, coupons and plan access passes, with feature flags that return a clear 503 instead of a broken screen.",
      "Local growth: UK postcodes resolve to city → borough → high street → local mall; local affiliate offers earn points on tracked link clicks and redeem through a controlled reward catalogue.",
      "Operational control: admin-controlled dashboard navigation per audience gates both routes and API endpoints, with audit logs and preview tokens; admin user drill-down is ~30× faster."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Stripe", "PayPal", "OAuth2 / JWT"],
    demo: "https://centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "vemtap",
    featured: true,
    title: "VEMTAP",
    category: "PRODUCTION_SAAS",
    tagline: "Turns a tap or scan into a customer relationship, even when the venue loses internet.",
    problem: "Venues wanted QR/NFC check-ins, offers and orders, but staff work on tablets with unreliable connectivity. Duplicate orders and lost taps were costing them customers and money.",
    description: "I built the platform behind tap-to-earn, nearby branch discovery, live messaging and a POS that keeps working offline. Staff can take orders, redeem rewards and sync later without charging anyone twice.",
    outcome: "1,326 endpoints, 211 entities and 251 test files are in production. Offline queues plus idempotent sync removed the duplicate-order class of bugs, and PostGIS keeps nearby-branch lookup under 10 ms.",
    metricBadges: [
      "1,326 REST Endpoints",
      "251 Test Files",
      "211 DB Entities",
      "Offline-First POS"
    ],
    architectureSpecs: [
      "Offline that behaves: a durable sync queue with transaction idempotency, so reconnecting replays safely instead of double-charging a customer.",
      "Location at tap speed: PostGIS spatial queries resolve the nearest branch in under 10 ms across dense store data.",
      "Live operations: Socket.io channels push order and interaction alerts to staff as they happen.",
      "Confidence to change things: 251 test files protect the money and loyalty paths before every release."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "PostGIS", "Redis", "Socket.io", "TypeORM", "NFC"],
    demo: "https://vemtap.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "247gbs-affiliates",
    featured: true,
    title: "247GBS_AFFILIATES",
    category: "FULL_STACK_SAAS",
    tagline: "A work marketplace that lets a services business delegate, review and pay affiliates without spreadsheets or chasing.",
    problem: "Account managers coordinated hundreds of micro-tasks over chat and spreadsheets. Nobody could say which affiliate was eligible, what had been delivered, or what had already been paid.",
    description: "I designed and built the full-stack platform (Next.js 16 + NestJS 11): onboarding, verification and quizzes, task assignment, accept/decline with reasons, deliverable review, messaging, referrals, appointments, cross-platform meeting scheduling and wallet earnings. Tasks and balances mirror Central Hub Solution so both sides see the same truth.",
    outcome: "The whole task lifecycle now runs in one place, from invitation to payout. Eligibility is enforced automatically, account managers get a bridge to Central Hub Solution projects and meetings, and 139 endpoints across 21 models are covered by 14 test files.",
    metricBadges: [
      "139 REST Endpoints",
      "21 DB Models",
      "14 Test Files",
      "Escrow-Backed Payouts"
    ],
    architectureSpecs: [
      "Explicit states, no guesswork: submitted → quoted → assigned → submitted → reviewed → completed, with a mandatory reason every time a task is declined.",
      "Eligibility enforced in code: only active, verified, onboarded affiliates with a linked Central Hub Solution account and a passed quiz can be delegated work.",
      "Money mirrored, never duplicated: the affiliate wallet is read from Central Hub Solution, and settlement uses idempotent ledger entries.",
      "Pence, not floats: every affiliate amount is integer pence from quote to charge to payout, eliminating rounding drift.",
      "One schedule across products: appointments and meetings are proxied to Central Hub Solution so business owners, account managers and consultants reserve the same slots.",
      "Local reach: region discovery filters by distance from a postcode or location, with a 50-mile radius as the default."
    ],
    stack: ["Next.js", "React", "NestJS", "TypeScript", "PostgreSQL", "TypeORM", "TanStack Query", "Zustand", "Tailwind CSS"],
    demo: "https://247gbsaffiliates.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "vemtap-affiliate",
    featured: true,
    title: "VEMTAP_AFFILIATE",
    category: "PRODUCTION_SAAS",
    tagline: "Field agents map local businesses, move leads through a pipeline and get paid commission without chasing spreadsheets.",
    problem: "Vemtap's field agents and line managers tracked market mapping, leads and follow-ups in chat. Territories, KYC and commissions were opaque, and duplicate businesses kept entering the pipeline.",
    description: "I built the affiliate management platform: field activity and market mapping, a lead journey from new to subscribed or lost, duplicate detection and similarity clusters, target and cluster rules, KYC uploads, WhatsApp-assisted sending and an SMS engine with daily caps and blacklist filtering, all scoped by role and line manager.",
    outcome: "Agents work one pipeline and managers see real conversion data. The system ships 297 endpoints across 47 controllers, 58 Prisma models and 53 test files, and I fixed Postgres pool exhaustion that surfaced under Supabase and Neon connection limits.",
    metricBadges: [
      "297 REST Endpoints",
      "58 Prisma Models",
      "53 Test Files",
      "Role-Scoped Pipeline"
    ],
    architectureSpecs: [
      "One journey state machine: NEW, CONTACTED, VISITED, INTERESTED, FOLLOW_UP_REQUIRED, NOT_INTERESTED, SUBSCRIBED, EXPIRED and LOST_CLOSED; an active subscription cancels pending follow-ups.",
      "Duplicate detection and similarity clustering stop the same business being captured twice; cluster targets and assignments drive daily missions.",
      "Communication uses shared routes and separate pool clients, with phone trigram indexes and forced connection limits to stop P2024 and EMAXCONNSESSION errors.",
      "Strict RBAC and IDOR scoping keep non-admin sales reps inside their own leads, with supervisor and line-manager visibility where assigned."
    ],
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "TypeScript", "Supabase", "WhatsApp", "SMS"],
    demo: "https://affiliate.vemtap.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "mcom-mall",
    featured: true,
    title: "MCOM_MALL",
    category: "PRODUCTION_SAAS",
    tagline: "A multi-vendor marketplace where vouchers, gift cards and loyalty points all settle correctly.",
    problem: "Vendors wanted their own storefronts, but the business wanted one checkout that could accept cash, points, gift cards and campaign vouchers without double-spending a customer's balance.",
    description: "I built the multi-vendor marketplace API and seller tooling: vendor-scoped catalogs, partnerships, orders, bookings, coupons, gift cards, vouchers and settlement, plus access passes, plan quotas, TakeDeals affiliate workflows and OTP-guarded checkout. Every redemption runs through Central Hub Solution's wallet and rewards, and listings filter by Central Hub Solution geography.",
    outcome: "One checkout now handles every instrument the ecosystem issues. Atomic deductions and ledger-backed settlement removed the double-spend and stale-reward bugs found when campaigns and checkout were tested end to end, and 823 endpoints across 199 entities are covered by 55 test files.",
    metricBadges: [
      "823 REST Endpoints",
      "199 DB Entities",
      "55 Test Files",
      "MCOM Pay + Wallet"
    ],
    architectureSpecs: [
      "Atomic redemption: row locks plus database transactions keep coupon, gift card, voucher and access-pass use safe under concurrent checkout.",
      "Vendor isolation: scoped catalogs, order routing and settlement ledgers stop one vendor seeing or touching another's data.",
      "Reward and payment interoperability: MCOM Pay charges, wallet balances, rewards and access passes line up across Mall, Rewards and Central Hub Solution.",
      "Delivery you can audit: gift-card and voucher emails queue through Resend with recipient reconciliation and OTP guards; custom images are compressed and stored in Cloudinary.",
      "Queries that hold up: indexed geo columns (city → borough → high street → local mall) and targeted indexes keep dense product and order tables fast."
    ],
    stack: ["NestJS", "Next.js 16", "PostgreSQL", "TypeORM", "MCOM Pay", "Redis", "Resend", "Tailwind CSS"],
    demo: "https://mcommall.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "fundordonate",
    featured: true,
    title: "FUNDORDONATE",
    category: "PRODUCTION_SAAS",
    tagline: "A UK community funding platform where a donation in one city funds a local high street.",
    problem: "Local fundraising lived in disconnected forms and spreadsheets. Cities could not show progress, businesses could not run campaigns tied to real places, and donors could not see where the money went.",
    description: "I built the campaign and contribution backend for a UK city-hub network: the city → area → high street → business hierarchy, campaigns with rewards, founding memberships, contribution tracking, payouts and audit, with consumer and admin surfaces sharing one contract. I also built admin-controlled dashboard navigation access per audience, with a shared catalogue, API guards, preview tokens and Redis invalidation.",
    outcome: "Campaigns, rewards and memberships run on one auditable ledger across the network, and admins can switch dashboard pages and sections per audience without broken routes. I also hardened reward issuance, reservation, redemption and expiry across FundOrDonate, Mall and Rewards after an end-to-end test exposed cross-platform state drift.",
    metricBadges: [
      "229 REST Endpoints",
      "35 Prisma Models",
      "4-Level UK Geography",
      "Dashboard Access Control"
    ],
    architectureSpecs: [
      "Geography as the product: city, borough, high street and local mall are first-class entities, so every campaign and report rolls up correctly.",
      "Reward correctness across products: fixed the contracts between FundOrDonate, Mall and Rewards so issuances, reservations, redemptions and expiries agree.",
      "Commercial catalogue: membership plans and access passes carry capability maps, so features unlock per tier without code branches.",
      "Access control that holds: one shared dashboard catalogue drives navigation, route gates and API guards, with fresh previews and audited rollback.",
      "Security response: removed an obfuscated payload injected during an upstream sync and replaced local file scanning with validated direct uploads to Cloudinary."
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Cloudinary", "Stripe", "TypeScript"],
    demo: "https://fundordonate.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "247gbs-groups",
    featured: true,
    title: "247GBS_GROUPS",
    category: "PRODUCTION_SAAS",
    tagline: "Community groups, circles, contacts and chat for local businesses, wired into Central Hub Solution identity and geography.",
    problem: "Businesses wanted private groups and circles for their contacts, but invitations, membership, location and billing lived in different products. Unknown contacts could not be invited, and every app kept its own idea of the customer.",
    description: "I built the Groups backend on NestJS, Prisma and Central Hub Solution SSO: guided group hierarchy and setup, group and circle chat, contact invitations that reconcile on sign-up, Central Hub Solution geography (postcode → city → borough → high street → local mall), membership sync and prepaid access passes with a grant ledger.",
    outcome: "Groups ships with one Central Hub Solution identity, one access model and one chat surface. Access passes provision bundle entitlements at SSO, and 208 endpoints across 29 controllers run on 35 Prisma models.",
    metricBadges: [
      "208 REST Endpoints",
      "35 Prisma Models",
      "29 Controllers",
      "Access Pass Grants"
    ],
    architectureSpecs: [
      "Invite-by-email works for contacts who have no account yet; when they sign up, pending invitations and circles are claimed and reconciled.",
      "Geography is shared with Central Hub Solution, so groups, circles and lists resolve from postcode to city, borough, high street and local mall.",
      "Prepaid access passes live in an append-only grant ledger; purchases, codes, admin grants and Central Hub Solution bundles stack by expiry.",
      "Group and circle chat keeps ownership and admin roles explicit, including read-only admin groups and membership sync from Central Hub Solution."
    ],
    stack: ["NestJS", "React", "Vite", "Prisma", "PostgreSQL", "TypeScript", "Resend", "Redis"],
    demo: "https://247gbsgroups.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "listank",
    featured: true,
    title: "LISTANK",
    category: "PRODUCTION_SAAS",
    tagline: "Attendance, workforce management and a scoped public API for NGOs, schools, churches and membership organisations.",
    problem: "Organisations tracked attendance and shifts on paper or spreadsheets. Each branch needed its own workspace, but a simple sign-in leaked data across departments and locations.",
    description: "I built Listank end to end: a multi-tenant NestJS 12 and Prisma API with a Next.js 16 web app covering organisations, members, staff roles, departments, locations, schedules, shifts, geofenced device-bound attendance, events, activity reports, subscriptions and a 132-operation scoped integration API with signed webhooks.",
    outcome: "Every organisation gets an isolated workspace, a self-service subscription checkout and a developer API with 33 scopes, per-credential rate limits and monthly quotas. The repository ships 365 endpoints, 72 Prisma models and 15 test files.",
    metricBadges: [
      "365 REST Endpoints",
      "72 Prisma Models",
      "132 API Operations",
      "33 Fine-Grained Scopes"
    ],
    architectureSpecs: [
      "Tenant isolation starts in the auth context and continues through Prisma scoping, role permissions and department/location restrictions on member management.",
      "Attendance proofs combine geofencing, device binding, time windows and duplicate checks; staff can review corrections and alternative-device proofs.",
      "The integration API reuses domain services through synthetic principals, so API calls hit the same plan limits, scopes, notifications and webhooks as the UI.",
      "API keys are stored as SHA-256 hashes, rate limited per credential and cached for 15 seconds; rotation and revocation take effect immediately.",
      "Signed webhooks use HMAC-SHA256 with a retry queue, delivery logs and five backoff steps from one minute to about two hours."
    ],
    stack: ["NestJS", "Next.js 16", "Prisma", "PostgreSQL", "TypeScript", "Tailwind CSS", "JWT", "Turborepo"],
    demo: "https://listank.qrthrive.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "247gbs-audit",
    featured: true,
    title: "247GBS_AUDIT",
    category: "PRODUCTION_SAAS",
    tagline: "Turns a business's excess stock and empty capacity into rewards customers can actually claim.",
    problem: "Businesses join 247GBS with stock they cannot sell and time slots they cannot fill, but the audit that finds that waste lived in questionnaires and spreadsheets. Nobody could show a business what it was wasting or turn it into offers.",
    description: "I built the audit platform backend and public pre-audit flow: triage questions, sector calculators, audit gating, admin-configurable diagnosis and an MCOM recommendation engine. FundOrDonate reads the audit through signed M2M sharing, and admins manage default triage and audit templates from a gallery.",
    outcome: "Every business gets a scored audit with recovery estimates and concrete rewards to promote. Pre-audit progress revalidates against the live question bank, and 123 endpoints across 21 controllers are covered by 19 test files.",
    metricBadges: [
      "123 REST Endpoints",
      "21 Controllers",
      "17 DB Entities",
      "19 Test Files"
    ],
    architectureSpecs: [
      "Sector calculators turn answers into recovery ranges, so the audit produces pounds and hours instead of a PDF nobody uses.",
      "Published question banks are versioned; saved pre-audit progress is revalidated against the live set before submission.",
      "Diagnosis and MCOM recommendations are admin-configurable, with default triage and audit templates managed from an admin gallery.",
      "Signed service-to-service sharing lets FundOrDonate read pre-audit and audit data without opening a second login."
    ],
    stack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "TypeORM", "Redis", "Gemini API"],
    demo: "https://247gbsaudit.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "landmaka",
    featured: true,
    title: "LANDMAKA",
    category: "PRODUCTION_SAAS",
    tagline: "Delivery software built around the part maps get wrong: the last 50 metres.",
    problem: "Riders lose time circling estates because a pin is not an address. Dispatchers guess stop order, customers miss calls, and merchants cannot prove what happened at the door.",
    description: "I built a logistics API for merchants: structured location capture (gate, landmark, unit path), route optimisation for 5–12 stops, proof of delivery, customer consent links, scoped partner API keys and webhooks. Riders get a cockpit; merchants keep their existing dispatch system and integrate in three calls.",
    outcome: "Merchants integrate with three API touchpoints instead of replacing their stack. Every delivery now has a location version, an audit trail and signed proof of delivery, so “the rider said so” becomes evidence.",
    metricBadges: [
      "99 REST Endpoints",
      "19 DB Models",
      "3-Call Partner Integration",
      "Signed Proof of Delivery"
    ],
    architectureSpecs: [
      "Addresses that work in the real world: coordinates plus landmark, gate and unit path, versioned so a correction never silently rewrites history.",
      "Routes, not guesswork: stop optimisation with leg ETAs, constrained by dispatch hubs, corridors and zones.",
      "Proof, not promises: signed proof of delivery, call-attempt logs and a correction workflow create a complete audit trail.",
      "Partner-ready security: public vs secret API keys, role guards, consent magic links and a webhook event bus with retries."
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "TypeScript", "Resend", "Termii", "Vitest"],
    demo: null,
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "sought",
    featured: true,
    title: "SOUGHT",
    category: "FULL_STACK_SAAS",
    tagline: "Contract hiring with receipts: every match explains why it was chosen.",
    problem: "Contract hiring runs on inbound volume. Employers wade through unavailable or over-budget applicants; freelancers apply into a void. Both sides lack the same information: who is actually available and qualified right now.",
    description: "I built a two-sided talent marketplace where an employer publishes a contract once and gets a ranked shortlist. The matching engine is deterministic and unit-tested, and every score ships with per-dimension reasons and a plain-English summary. Freelancers see ranked opportunities, save or skip, receive offers and manage engagements.",
    outcome: "Matching is explainable and auditable: every score shows its reasons, payment does not change ranking, and unavailable candidates are filtered before an offer. The MVP covers auth, onboarding, both workspaces, matching, offers, engagements, messaging and notifications, persisted in PostgreSQL and covered by 9 test files.",
    metricBadges: [
      "93 REST Endpoints",
      "23 DB Models",
      "9 Test Files",
      "Deterministic Matching"
    ],
    architectureSpecs: [
      "Rules you can defend: required skills, budget, timezone overlap, availability and capacity are scored in a pure module with no framework imports.",
      "No mystery rankings: every match carries dimension reasons and a one-sentence rationale, and unavailable candidates are filtered before an offer can be sent.",
      "Two products, one contract: employer and freelancer workspaces share types and state machines, so an offer cannot exist in two states.",
      "Built to be operated: rate limiting, origin checks, session guards, BullMQ jobs and Redis caching from the first commit."
    ],
    stack: ["NestJS", "Next.js", "React", "PostgreSQL", "Prisma", "Redis", "BullMQ", "TypeScript"],
    demo: null,
    github: null,
    liveStatus: "LIVE_APP"
  },
  {
    id: "issueflow",
    featured: true,
    title: "ISSUEFLOW",
    category: "FULL_STACK_SAAS",
    tagline: "Jira-style issue tracking that a small team can run without an admin.",
    problem: "Small teams needed sprint boards and client separation, but existing tools were either too heavy or leaked one client's issues into another's workspace.",
    description: "I built a multi-tenant tracker solo in ~2 weeks: per-project issue numbering, Kanban workflows, comments, Web Push, offline PWA support and a Cmd+K palette. Tenant isolation is enforced at both the database and guard layers.",
    outcome: "Shipped a working SaaS in two weeks with strict tenant separation and an offline-first client. It is live with source code, and it is the clearest proof of how fast I can take a product from idea to production.",
    metricBadges: [
      "Built Solo in ~2 Weeks",
      "Strict Multi-Tenancy",
      "Offline PWA + Cmd+K",
      "Live & Open Source"
    ],
    architectureSpecs: [
      "Strict tenant isolation: row-level tenant guards and database middleware make cross-tenant leakage a blocked path, not a code-review promise.",
      "Monorepo speed: Turborepo shares types, DTOs and validation between client and API, so a contract change cannot drift.",
      "Offline first: PWA caching and background sync keep issue management usable on a weak connection."
    ],
    stack: ["NestJS", "React", "Vite", "Prisma", "PostgreSQL", "Turborepo", "Tailwind CSS", "PWA"],
    demo: "https://issuefloww.vercel.app/",
    github: "https://github.com/azeem-py",
    liveStatus: "OPEN_SOURCE"
  },
  {
    id: "mcom-reward",
    title: "MCOM_REWARD",
    category: "LOYALTY_FINTECH",
    tagline: "Loyalty, points and wallet top-ups across Stripe, PayPal and MCOM Pay, with double-spend prevention built in.",
    problem: "Businesses wanted points, stamps and tiered cashback, but topping up and redeeming from the same wallet invited race conditions and duplicate credits.",
    description: "I built the loyalty engine and customer wallet: point and stamp campaigns, tiered cashback, spend/visit/action earn methods, reward fulfilment from partners and MCOM Mall, top-ups through Stripe, PayPal and MCOM Pay, and entitlement sync back to Central Hub Solution.",
    outcome: "Campaigns, rewards and top-ups run on one wallet with distributed locks and transaction isolation. Plan variants control targeting, access passes stack by expiry, and signed webhooks confirm every asynchronous payment before credit.",
    metricBadges: [
      "515 REST Endpoints",
      "91 DB Entities",
      "79 Test Files",
      "MCOM Pay + Wallet"
    ],
    architectureSpecs: [
      "Double-spend prevention: Redis locks plus database transaction isolation across redemption, partner rewards and top-up flows.",
      "Campaign engine: multi-tier multipliers, stamp thresholds, unlimited rewards and expiry automation without bespoke code per campaign.",
      "Plan targeting: Standard, Pro and Pro+ variants control which rewards and campaigns each business can configure, with access passes as a fallback entitlement.",
      "Webhook verification: signed Stripe, PayPal and MCOM Pay events are the only path to a credit; Central Hub Solution membership updates sync in asynchronously."
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Stripe", "PayPal", "TypeORM"],
    demo: "https://mcomreward.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "mcom-vcard",
    title: "MCOM_VCARD",
    category: "PRODUCTION_SAAS",
    tagline: "Digital business cards and eCards that stay current after the print run, with QR sharing, templates and scan tracking.",
    problem: "Printed cards go stale the day someone changes role, and businesses had no way to measure whether a card or QR scan actually led anywhere.",
    description: "I shipped a digital card and eCard platform with template-driven creation, QR sharing, sectioned content blocks, subcards with family and friend permissions, appointments, public scan tracking and rewards-backed engagement, gated by MCOM SSO and billing.",
    outcome: "Members update a card once and every shared link stays current; eCards support claim links, counter redemption and expiry; the phase-4 hardening pass added browser E2E, accessibility and route-health tests and removed frontend mocks.",
    metricBadges: [
      "649 REST Endpoints",
      "102 DB Entities",
      "56 Test Files",
      "eCards + Appointments"
    ],
    architectureSpecs: [
      "Sectioned card engine: upsertable content blocks and per-card sharing, exchange and redemption controls.",
      "Template lifecycle: claim, apply and duplicate without losing saved content across designs.",
      "Public tracking: unauthenticated slug-based view, scan and share counters wired into analytics events.",
      "Billing gate: Central Hub Solution SSO with signed webhooks controlling access to paid card features.",
      "Hardening pass: server-side template eligibility, locked sections, ownership checks, throttled auth and PIN unlock, and transactional redemption."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Redis", "React", "Vite", "Turborepo"],
    demo: "https://mcomvcard.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "mcom-links",
    title: "MCOM_QLINK",
    category: "PRODUCTION_SAAS",
    tagline: "Turns shopfront QR/NFC tags into a rotating local offer network that never shows a blank screen.",
    problem: "A static QR code sends every customer to the same offer, and when a business pauses billing the customer gets a dead page. Advertisers also wanted local relevance, not national noise.",
    description: "I built McomQLink as a centralized rotator that gives each scan the next eligible offer, with weighted hyper-local, nearby and national layers, branded fallbacks and billing-gated exposure. I also added plan quotas, campaign galleries, QR codes, analytics and customer accounts.",
    outcome: "Every scan returns a relevant, live offer. Suspended billing drops an advertiser from rotation immediately, plan allowances cap campaign volume, and admin approval keeps offers out of rotation until they are ready.",
    metricBadges: [
      "160 REST Endpoints",
      "36 Prisma Models",
      "29 Controllers",
      "8 Test Files"
    ],
    architectureSpecs: [
      "Atomic rotator pointer: sequential next-offer memory with looping and a branded fallback, safe under concurrent scans.",
      "Weighted 3-layer routing: hyper-local, nearby expansion and national layers with probability boosts.",
      "Monetization guard: suspended billing instantly removes offers from rotation; plan rules cap campaign creation and exposure.",
      "Multi-portal tenancy: admin, agent and business dashboards with scan, click and claim analytics.",
      "Plan controls: per-placement quotas, expired-plan hiding, repurchase prompts and duplicate pricing cleanup."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "React", "Vite", "Turborepo"],
    demo: "https://mcomqlink.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "mcom-spin",
    title: "MCOM_SPIN",
    category: "LOYALTY_FINTECH",
    tagline: "Spin-to-win campaigns with real prize inventory, wallets and leaderboards for malls and local businesses.",
    problem: "Gamified promotions are easy to launch and hard to control: prizes run out, codes get reused, and nobody can prove a campaign drove repeat visits.",
    description: "I engineered a gamified loyalty platform where customers play campaigns, win prizes and redeem them across local businesses, with business, customer and mall-admin portals. I also cleared N+1 queries, removed mocked data and shipped the unified membership and plan layer.",
    outcome: "Prize inventory, QR/code redemption and expiry-aware wallets are enforced server-side, while leaderboards, referrals and events keep customers coming back. The repository ships 333 endpoints, 99 Prisma models and 41 test files.",
    metricBadges: [
      "333 REST Endpoints",
      "99 DB Models",
      "41 Test Files",
      "Leaderboards & Referrals"
    ],
    architectureSpecs: [
      "Prize campaign engine: reward inventory with QR/code redemption and expiry-aware customer wallets.",
      "Multi-sided portals: business, customer and mall-admin surfaces with RBAC and moderation flows.",
      "Engagement loop: leaderboards, referrals, promotions, events and notification pipelines.",
      "Central Hub Solution billing: SSO with platform-slug activation and webhook-driven access control."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Next.js", "Tailwind CSS", "Turborepo"],
    demo: "https://mcomspin.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "affiliate-platform",
    title: "AFFILIATE_BASE_PRO",
    category: "LOYALTY_FINTECH",
    tagline: "Multi-level affiliate payouts with NUBAN KYC and scheduled Paystack batches across 257 endpoints.",
    problem: "Paying recruiters and their recruiters manually does not scale, and transferring to an unverified Nigerian bank account turns a growth channel into a support queue.",
    description: "I implemented multi-level commission and recruiter-override logic, live NUBAN verification before a transfer is authorized, and scheduled Paystack batch payouts through BullMQ.",
    outcome: "Commission is calculated recursively and paid in retryable batches; every recipient is verified first, and a failed batch does not become a duplicate payment.",
    metricBadges: [
      "257 REST Endpoints",
      "Automated Payouts",
      "KYC Bank Verification",
      "BullMQ Queue"
    ],
    architectureSpecs: [
      "Hierarchical overrides: a recursive calculation engine for parent and multi-tier recruiter commissions.",
      "Asynchronous payouts: BullMQ jobs with exponential retry for scheduled Paystack transfer batches.",
      "Instant KYC: live NUBAN resolution before a transfer can be authorized."
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Paystack API", "BullMQ", "Redis"],
    demo: null,
    github: null,
    liveStatus: "ENTERPRISE_API"
  },
  {
    id: "qr-thrive",
    title: "QR_THRIVE",
    category: "PRODUCTION_SAAS",
    tagline: "Dynamic QR codes that can change destination, form and price without reprinting a single tag.",
    problem: "Businesses print QR codes on menus, flyers and shopfronts, then need to change where they point. Reprinting is slow, and one code cannot serve different regions.",
    description: "I engineered dynamic QR codes with lead-capture form builders and geo-based regional pricing, integrated with Vemtap through signed service-to-service auth.",
    outcome: "One printed tag can be re-pointed at any time, regional visitors see the right currency and pricing, and redirects are edge-cached to stay fast on a phone scan.",
    metricBadges: [
      "95 REST Endpoints",
      "HMAC-SHA256 SSO",
      "Dynamic Routing",
      "Geo-Pricing Engine"
    ],
    architectureSpecs: [
      "Cross-platform SSO: HMAC-SHA256 service auth for unified sessions with Vemtap.",
      "Geo-IP routing: regional pricing and currency resolved at redirect time.",
      "Edge-cached redirects: microsecond routing keeps physical scans instant."
    ],
    stack: ["NestJS", "PostgreSQL", "Redis", "SSO Architecture", "TypeScript"],
    demo: "https://qrthrive.com",
    github: null,
    liveStatus: "ENTERPRISE_API"
  },
  {
    id: "logos-campus",
    title: "LOGOS (CampusConnect)",
    category: "FULL_STACK_SAAS",
    tagline: "Open-source social learning with TF-IDF recommendations and offline study for students.",
    problem: "Students drown in study material that is not relevant to their course, and campus communities live across group chats with no memory.",
    description: "I built a social learning platform for academic communities with quizzes, study communities, TF-IDF content recommendations and PWA offline access.",
    outcome: "Recommendations match students to material by topic rather than popularity, and Redis caching keeps quiz leaderboards and community feeds instant on a weak campus connection.",
    metricBadges: [
      "133 REST Endpoints",
      "30 DB Models",
      "14 Test Files",
      "TF-IDF Recommendations"
    ],
    architectureSpecs: [
      "Recommendation algorithm: TF-IDF vector similarity matches students to tailored study material.",
      "Sub-millisecond cache: Redis keeps real-time quiz leaderboards and community feeds fast.",
      "Open source: built on modern open standards under a permissive licence."
    ],
    stack: ["NestJS", "React", "Prisma", "PostgreSQL", "Redis", "PWA"],
    demo: "https://logos.devazeem.cv/feed",
    github: "https://github.com/azeem-py",
    liveStatus: "OPEN_SOURCE"
  },
  {
    id: "woomanager",
    title: "WOOMANAGER",
    category: "CONTRACT_WORKS",
    tagline: "ERP sync that cut stockout mismatches by 95% for a WooCommerce retailer.",
    problem: "The retailer's storefront and internal inventory disagreed constantly, so staff sold stock that was not there and re-keyed orders by hand.",
    description: "I led backend architecture for a unified WooCommerce dashboard: ERP synchronization for 10,000+ catalog items, normalized API payloads and typed React Query hooks for every endpoint.",
    outcome: "Inventory stopped drifting between systems, stockout mismatches fell by 95%, and the dashboard loads 40% faster on clean, predictable payloads.",
    metricBadges: [
      "10,000+ Items Synced",
      "95% Fewer Stockouts",
      "React Query Hooks",
      "Client Delivered"
    ],
    architectureSpecs: [
      "API normalization: transformed WooCommerce responses into clean, predictable client payloads.",
      "Optimistic UI: React Query mutations reflect changes instantly and reconcile when the server confirms."
    ],
    stack: ["NestJS", "React", "TanStack Query", "WooCommerce API", "TypeScript"],
    demo: null,
    github: null,
    liveStatus: "CLIENT_DELIVERED"
  },
  {
    id: "247gbs-rewards-console",
    title: "247GBS_REWARDS_CONSOLE",
    category: "PRODUCTION_SAAS",
    tagline: "A super-admin control room that shows one customer across every campaign they touch.",
    problem: "Rewards operators were reading five dashboards to answer one question: is this person a real repeat customer, and are they being paid correctly?",
    description: "I built the super-admin backend and dashboard: cross-campaign customer identity, real KPI deltas, entity search, keyboard shortcuts and hardened admin endpoints over the rewards platform.",
    outcome: "Operators can see one person across campaigns, spot duplicates and follow the money without exports. Admin endpoints are hardened, and the console shares Central Hub Solution SSO instead of a second password.",
    metricBadges: [
      "106 REST Endpoints",
      "23 DB Entities",
      "25 Test Files",
      "Central Hub Solution SSO"
    ],
    architectureSpecs: [
      "One customer, many campaigns: identity resolution merges repeated customers without losing per-campaign history.",
      "KPIs with context: deltas are computed against real prior periods, not hard-coded arrows.",
      "Operational speed: entity search, shortcuts and full data tables replace manual exports."
    ],
    stack: ["NestJS", "React", "Vite", "PostgreSQL", "TypeORM", "Tailwind CSS"],
    demo: "https://247gbsrewards.centralhubsolution.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "selogs",
    title: "SELOGS",
    category: "PRODUCTION_SAAS",
    tagline: "A multi-tenant vehicle entry and security log for gates, devices and guard shifts.",
    problem: "Security teams at gated sites log vehicle entries on paper or spreadsheets. Branches, guards and devices need separate access, and nobody can see which vehicles are still on site.",
    description: "I built the full-stack platform: a NestJS and Prisma API with a React PWA covering organisations, branches, gates, devices, entry check-in and check-out, active vehicles, staff shifts, notifications, analytics, plans, Paystack billing and webhooks.",
    outcome: "Security teams see active vehicles and entry history in real time, with tenant isolation and role-scoped staff access. The system ships 84 endpoints, 15 Prisma models and 17 test files.",
    metricBadges: [
      "84 REST Endpoints",
      "15 Prisma Models",
      "17 Test Files",
      "PWA + Paystack Billing"
    ],
    architectureSpecs: [
      "Gate and device registry: each branch assigns devices and gates without mixing tenants.",
      "Shift-aware staff access: check-in, check-out and active vehicle views follow the staff role and branch.",
      "Billing in the same system: plans, subscriptions, invoices, add-ons and Paystack webhooks run beside the entry log.",
      "PWA client: guards can use the app on a phone or tablet and keep working through a flaky connection."
    ],
    stack: ["NestJS", "React", "Vite", "Prisma", "PostgreSQL", "Paystack", "Socket.io", "PWA"],
    demo: "https://se.qrthrive.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "vemtap-fos",
    title: "VEMTAP_FOS",
    category: "PRODUCTION_SAAS",
    tagline: "The financial planning workspace inside Vemtap: budgets, expenses, P&L, cashflow and transfers.",
    problem: "Business owners were keeping budgets, expenses and cashflow in spreadsheets beside the Vemtap tools they already used. Planning data did not match the live business data.",
    description: "I built the planning, profile, records and transfers modules for Vemtap FOS and connected them to the Vemtap API, with a hardened Vite API proxy and tests.",
    outcome: "Owners can plan budgets, track expenses, watch P&L and cashflow and move transfers beside their Vemtap login instead of keeping a second spreadsheet.",
    metricBadges: [
      "Planning & Budgets",
      "P&L + Cashflow",
      "Expenses & Transfers",
      "Live on Vemtap"
    ],
    architectureSpecs: [
      "Planning and goals views share one API client with the rest of Vemtap FOS.",
      "Records, profile and transfer screens use typed DTOs and consistent error states.",
      "Vite dev and production proxies forward API calls without exposing backend secrets.",
      "Tests cover the API proxy and core formatters before deploy."
    ],
    stack: ["React", "Vite", "TypeScript", "Vemtap API", "Tailwind CSS"],
    demo: "https://fos.vemtap.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "harvite",
    title: "HARVITE",
    category: "FULL_STACK_SAAS",
    tagline: "Membership, events and community management for churches, ministries and NGOs.",
    problem: "Community organisations ran invites, forms, branches, payments and follow-up across separate tools. The platform owner also needed one place to manage tenants, billing and content.",
    description: "I built full-stack modules for Harvite (formerly Vangly): organisations, branches, workers, invites, forms, domains, wallets, payments and a super-admin console, with httpOnly cookie auth, Paystack integration, SEO landing pages and PWA support.",
    outcome: "Organisations get one dashboard for their people, events and payments, and the platform owner can manage tenants, white-label settings and billing from the super-admin console.",
    metricBadges: [
      "Super-Admin Console",
      "httpOnly Cookie Auth",
      "Paystack Billing",
      "PWA Support"
    ],
    architectureSpecs: [
      "Multi-tenant workspace: organisations own their branches, workers, forms and responses.",
      "Super-admin operations: organisations, subscriptions, wallet, white-label settings, content and audit logs in one console.",
      "Secure sessions: httpOnly cookie auth with cross-subdomain cookie settings for production.",
      "Payments and forms: Paystack checkout, form builders, responses and public landing pages per organisation."
    ],
    stack: ["Next.js 16", "React", "Paystack", "PWA", "TypeScript", "Tailwind CSS"],
    demo: "https://ev.qrthrive.com",
    github: null,
    liveStatus: "PRODUCTION"
  },
  {
    id: "ourloop",
    title: "OURLOOP",
    category: "FULL_STACK_SAAS",
    tagline: "A private space for couples: chat, shared memories, a diary and small games.",
    problem: "Couples split photos, notes and chat across messaging apps that were not built for two. Shared memories and little daily rituals end up buried in camera rolls.",
    description: "I built a Next.js 16 and Prisma/Supabase PWA with real-time chat, voice notes, media capture from the camera, a shared diary, memories, reactions, reply threading, mini-games (Couple Wordle, Who's Most Likely, Connect Four and Tic-Tac-Toe), Google OAuth with CSRF protection and Web Push notifications.",
    outcome: "Both partners share one timeline, one chat and one diary from phone or desktop. It supports older mobile devices (iOS 12+) and stays usable offline as a PWA across 10 Prisma models.",
    metricBadges: [
      "Real-Time Chat + Voice",
      "PWA + Web Push",
      "10 Prisma Models",
      "Google OAuth + CSRF"
    ],
    architectureSpecs: [
      "Private by default: couple pairing gates every memory, diary entry, message and game session.",
      "Chat that feels instant: optimistic UI for text, media and voice notes, with reply threading and reactions.",
      "Shared rituals: daily diary, memories, On This Day cards, countdowns and turn-based mini-games.",
      "Built for real phones: PWA install, push notifications and an iOS 12+ friendly bundle."
    ],
    stack: ["Next.js 16", "React", "Prisma", "PostgreSQL", "Supabase", "Web Push", "Google OAuth", "Tailwind CSS"],
    demo: null,
    github: null,
    liveStatus: "PERSONAL_PROJECT"
  },
  {
    id: "bytelog",
    title: "BYTELOG",
    category: "BACKEND_&_SYSTEMS",
    tagline: "Privacy-first computer usage analytics in Rust that keeps every metric on your machine.",
    problem: "Low-level monitors show a snapshot and cloud trackers upload everything. Neither answers what you actually worked on this week without giving up privacy.",
    description: "I built a native Rust daemon, CLI and TUI on SQLite: cross-platform collectors for CPU, memory, disk, network, battery, thermals and GPU, active-window and typing analytics with privacy-preserving buckets, session and project extraction, tiered rollups, heatmaps and a terminal dashboard.",
    outcome: "All data stays in a local SQLite database, with bounded threads and channels instead of an async runtime, busy-timeout pragmas to avoid SQLITE_BUSY, and exports for further analysis.",
    metricBadges: [
      "Rust + SQLite",
      "Daemon + CLI + TUI",
      "Cross-Platform Collectors",
      "Local-Only Storage"
    ],
    architectureSpecs: [
      "Collector threads sample telemetry on fixed ticks and send metrics over bounded channels.",
      "Active-window hooks feed project extraction and typing analytics without storing raw keystrokes.",
      "Tiered storage rolls raw samples into minute and hour tables to keep SQLite small.",
      "CLI handlers and a TUI expose stats, heatmaps, records, benchmarks and exports."
    ],
    stack: ["Rust", "SQLite", "Ratatui", "Windows / macOS / Linux", "CLI / TUI"],
    demo: null,
    github: null,
    liveStatus: "OPEN_SOURCE"
  },
  {
    id: "loan-sim",
    title: "LOAN_SIM",
    category: "BACKEND_&_SYSTEMS",
    tagline: "A simulated Nigerian lending backend with double-entry money and fake rails.",
    problem: "Lending products fail on money invariants: double disbursement, misallocated payments and webhook replays. Testing those paths against real banks is slow and expensive.",
    description: "I built a modular monolith on Bun, Hono and Prisma/SQLite: auth, customers, KYC, risk engines, loan products, applications with a state machine, loans, payments, a double-entry ledger, collections, reports, admin, HMAC webhooks with idempotency and fake providers behind interfaces.",
    outcome: "Runs locally with 29 Prisma models and 36 unit, integration and failure tests covering ledger invariants, idempotency, reversals and collections.",
    metricBadges: [
      "29 Prisma Models",
      "36 Unit & E2E Tests",
      "Double-Entry Ledger",
      "HMAC Idempotent Webhooks"
    ],
    architectureSpecs: [
      "Modular monolith: routes call services, services own business rules, Prisma handles persistence.",
      "Fake providers behind interfaces: KYC, bank, payment gateway, queue and cache can be swapped for real clients.",
      "Money invariants: double-entry ledger postings, payment allocation and reversal paths keep balances consistent.",
      "Safe retries: unique provider references, event IDs and idempotency keys stop duplicate disbursements."
    ],
    stack: ["Bun", "Hono", "Prisma", "SQLite", "TypeScript", "Zod"],
    demo: null,
    github: null,
    liveStatus: "SIMULATION_POC"
  },
  {
    id: "aboi-ngo",
    title: "ABOI_NGO",
    category: "CONTRACT_WORKS",
    tagline: "Multilingual website for a Beninese NGO, with donations, Waqf endowment and a full CMS.",
    problem: "The NGO's public site needed to work in English, French and Arabic and let non-technical staff publish news, media and donation appeals without a developer.",
    description: "I built a Next.js 16 and Prisma site with three-language i18n, donation and Waqf endowment flows, beneficiary stories, a blog CMS, a WordPress-style media library, page analytics, Google Maps and SEO metadata with JSON-LD, sitemap and robots.",
    outcome: "Staff publish updates in three languages and track visits and donations from one admin, with structured data and metadata wired for search.",
    metricBadges: [
      "EN / FR / AR i18n",
      "Blog + Media CMS",
      "Donation & Waqf Flows",
      "Analytics + JSON-LD"
    ],
    architectureSpecs: [
      "Three locales (English, French, Arabic) share one page tree and content model.",
      "Admin CMS: blog posts, media library, site settings, contacts and donation records.",
      "Donation stack: amount presets, donor details, confirmation flow and Waqf endowment section.",
      "Search and sharing: localized metadata, JSON-LD, sitemap, robots and visit tracking."
    ],
    stack: ["Next.js 16", "React", "Prisma", "PostgreSQL", "next-intl", "TypeScript"],
    demo: null,
    github: null,
    liveStatus: "CLIENT_DELIVERED"
  }
];

const SYSTEM_LOGS = [
  { id: 1, timestamp: "2026-12-24", level: "SUCCESS", message: "MCOM Rewards/Mall: reward redemption, earn methods, gift cards, vouchers and OTP-guarded checkout live." },
  { id: 2, timestamp: "2026-12-23", level: "SUCCESS", message: "Listank: multi-tenant attendance platform with 365 endpoints, 72 models and a 132-operation scoped API." },
  { id: 3, timestamp: "2026-12-22", level: "SUCCESS", message: "Central Hub Solution: MCOM Pay double-entry ledger, local affiliate offers, meetings and membership sync live." },
  { id: 4, timestamp: "2026-12-18", level: "SUCCESS", message: "Dashboard access control shipped across FundOrDonate, Groups, Mall, VCard and Rewards." },
  { id: 5, timestamp: "2026-12-01", level: "INFO", message: "247GBS Groups access passes and Central Hub Solution bundle grants live at SSO." },
  { id: 6, timestamp: "2026-11-25", level: "SUCCESS", message: "247GBS Audit: diagnosis and MCOM recommendation engine; signed M2M sharing with FundOrDonate." },
  { id: 7, timestamp: "2026-11-18", level: "INFO", message: "IssueFlow redesign and workspace hardening shipped." },
  { id: 8, timestamp: "2026-10-24", level: "SUCCESS", message: "Sought MVP: deterministic matching where every score explains itself." }
];

const GEAR = {
  stack: ["NestJS", "TypeScript", "PostgreSQL (PostGIS)", "Prisma / TypeORM", "Redis", "MCOM Pay / Stripe / PayPal", "Docker"],
  architecture: ["Multi-Tenant Isolation", "OAuth2 SSO + Signed Tokens", "Double-Entry Ledgers", "Escrow & Idempotent Payouts", "Explainable Matching", "PostGIS & Route Optimisation", "Dashboard Access Control"]
};

// --- Utilities & Hooks ---

const useKonamiCode = (callback) => {
  const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const [, setInput] = useState([]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const newItem = e.key;
      setInput(prevInput => {
        const newInput = [...prevInput, newItem];
        if (newInput[newInput.length - 1] !== sequence[newInput.length - 1]) {
          return newItem === sequence[0] ? [newItem] : [];
        }
        if (newInput.length === sequence.length) {
          callback();
          return [];
        }
        return newInput;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [callback]);
};

const callGemini = async (userQuery) => {
  const apiKey = "";

  const systemPrompt = `
    You are the AI interface for Azeem Sanusi's portfolio.
    Persona: Direct, practical backend engineer who explains business problems before technology.
    Profile: Azeem Sanusi, Backend & Platform Engineer (NestJS, TypeScript, PostgreSQL, PostGIS, Redis). 16 Synergify products, 6,000+ endpoints, 2,500+ commits. Lead Backend Developer at Synergify.
    Flagship work: Central Hub Solution (identity, wallet and billing hub for nine products, plus an escrow-backed affiliate task marketplace), Vemtap (QR/NFC engagement + offline POS), 247GBS Affiliates, MCOM commerce and loyalty suite, 247GBS Audit, 247GBS Groups, Listank, Vemtap Affiliate, FundOrDonate.
    Independent work: Landmaka (delivery logistics), Sought (explainable hiring marketplace), IssueFlow (multi-tenant tracker), Logos, OurLoop, ByteLog.
    Strength: takes an undefined operational problem and owns it from schema design to production support. Cares about idempotency, permissions and audit trails.
    Resume: Downloadable directly on page.
    Contact: ${CONFIG.email} | WhatsApp: ${CONFIG.phone}.
  `;

  const delays = [1000, 2000];

  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userQuery }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      if (!response.ok) throw new Error(response.statusText);
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Response received.";
    } catch (error) {
      console.warn("AI Uplink fallback active:", error);
      if (i === delays.length) {
        const q = userQuery.toLowerCase();
        if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
          return `Azeem's resume can be opened in a new tab with VIEW_CV or downloaded with DOWNLOAD_CV, or opened directly at /Azeem_Sanusi_resume.pdf.`;
        }
        if (q.includes("vemtap") || q.includes("synergify") || q.includes("experience") || q.includes("central")) {
          return `At Synergify, Azeem leads the backend for the MCOM ecosystem and 247GBS product line: Central Hub Solution (639 endpoints, 144 Prisma models) provides one identity, a double-entry GBP wallet, billing and a signed partner API for nine products. He shipped Vemtap (1,326 endpoints, 251 test files), the commerce suite (Mall 823, Rewards 515, Spin 333, VCard 649, Links 160), 247GBS Affiliates (139), 247GBS Audit (123), Groups (208), Listank (365) and the Vemtap Affiliate System (297).`;
        }
        if (q.includes("landmaka") || q.includes("sought") || q.includes("issueflow") || q.includes("project") || q.includes("logo") || q.includes("ourloop") || q.includes("bytelog")) {
          return `Azeem's independent products include Landmaka (delivery logistics with proof of delivery and a 3-call partner API), Sought (a hiring marketplace where every match explains itself), FundOrDonate (UK community funding with rewards), IssueFlow (a multi-tenant tracker built solo in two weeks), Logos (social learning with TF-IDF recommendations), OurLoop (couple app with chat, voice notes, memories and games), ByteLog (local-first Rust analytics) and Loan Sim (simulated lending backend). Live links are on the project cards.`;
        }
        if (q.includes("contact") || q.includes("hire") || q.includes("email")) {
          return `Reach Azeem directly at ${CONFIG.email} or WhatsApp at ${CONFIG.phone}. Open to backend, platform and payments roles.`;
        }
        return `SYSTEM_ONLINE: Azeem Sanusi is a Backend & Platform Engineer (NestJS / TypeScript / PostgreSQL) with 16 Synergify products and 6,000+ endpoints shipped. He owns problems end to end: schema, contracts, money movement and production support.`;
      }
      await new Promise(r => setTimeout(r, delays[i]));
    }
  }
};

// --- Mini Games (Mobile Optimized) ---

const DPadButton = ({ onClick, icon: Icon, className }) => (
  <button
    onClick={(e) => { e.preventDefault(); onClick(); }}
    className={`p-3.5 bg-zinc-200 dark:bg-zinc-800 rounded-xl active:scale-90 transition-transform touch-manipulation flex items-center justify-center shadow-sm ${className}`}
  >
    <Icon size={22} className="text-zinc-700 dark:text-zinc-300" />
  </button>
);

const SnakeGame = () => {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [dir, setDir] = useState({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gridSize = 16;

  const changeDir = useCallback((newDir) => {
    setDir(prevDir => {
      if (gameOver) return prevDir;
      if ((prevDir.x === 1 && newDir.x === -1) ||
        (prevDir.x === -1 && newDir.x === 1) ||
        (prevDir.y === 1 && newDir.y === -1) ||
        (prevDir.y === -1 && newDir.y === 1)) {
        return prevDir;
      }
      return newDir;
    });
  }, [gameOver]);

  useEffect(() => {
    const handleKey = (e) => {
      switch (e.key) {
        case 'ArrowUp': changeDir({ x: 0, y: -1 }); break;
        case 'ArrowDown': changeDir({ x: 0, y: 1 }); break;
        case 'ArrowLeft': changeDir({ x: -1, y: 0 }); break;
        case 'ArrowRight': changeDir({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [changeDir]);

  useEffect(() => {
    if (gameOver) return;
    const move = setInterval(() => {
      setSnake(prev => {
        const newHead = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };
        if (newHead.x < 0 || newHead.x >= gridSize || newHead.y < 0 || newHead.y >= gridSize || prev.some(p => p.x === newHead.x && p.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }
        const newSnake = [newHead, ...prev];
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 1);
          setFood({ x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) });
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    }, 160);
    return () => clearInterval(move);
  }, [dir, food, gameOver]);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="mb-2 font-mono text-emerald-600 dark:text-emerald-500 font-bold text-xs sm:text-sm">SCORE: {score}</div>
      <div className="grid bg-zinc-900 border border-zinc-700 shadow-xl max-w-full" style={{ gridTemplateColumns: `repeat(${gridSize}, clamp(12px, 4vw, 16px))` }}>
        {Array.from({ length: gridSize * gridSize }).map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);
          const isSnake = snake.some(p => p.x === x && p.y === y);
          const isFood = food.x === x && food.y === y;
          return <div key={i} className={`aspect-square ${isSnake ? 'bg-emerald-500' : isFood ? 'bg-rose-500' : 'bg-transparent'}`} />;
        })}
      </div>
      {gameOver && <div className="mt-3 text-rose-500 font-bold text-xs">GAME OVER</div>}
      <button onClick={() => { setSnake([{ x: 8, y: 8 }]); setGameOver(false); setScore(0); setDir({ x: 0, y: -1 }); }} className="mt-3 px-4 py-2 bg-zinc-800 text-zinc-200 text-xs hover:bg-zinc-700 rounded-lg font-mono flex items-center gap-2">
        <RotateCcw size={14} /> RESTART
      </button>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:hidden w-44">
        <div />
        <DPadButton onClick={() => changeDir({ x: 0, y: -1 })} icon={ChevronUp} />
        <div />
        <DPadButton onClick={() => changeDir({ x: -1, y: 0 })} icon={ChevronLeft} />
        <DPadButton onClick={() => changeDir({ x: 0, y: 1 })} icon={ChevronDown} />
        <DPadButton onClick={() => changeDir({ x: 1, y: 0 })} icon={ChevronRight} />
      </div>
    </div>
  );
};

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  function calculateWinner(squares) {
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
    }
    return null;
  }

  const winner = calculateWinner(board);

  const handleClick = (i) => {
    if (winner || board[i]) return;
    const newBoard = [...board];
    newBoard[i] = isX ? 'X' : 'O';
    setBoard(newBoard);
    setIsX(!isX);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className={`mb-4 font-mono font-bold text-sm sm:text-base ${winner ? 'text-amber-500 animate-pulse' : 'text-zinc-500 dark:text-zinc-400'}`}>
        {winner ? `WINNER: ${winner} ~` : (
          <span>NEXT: <span className={isX ? "text-emerald-500" : "text-rose-500"}>{isX ? 'X' : 'O'}</span></span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2 bg-zinc-200 dark:bg-zinc-800/50 p-2 sm:p-3 rounded-xl backdrop-blur-sm border border-zinc-300 dark:border-zinc-700 shadow-xl max-w-full">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-zinc-50 dark:bg-zinc-900/80 text-2xl sm:text-4xl font-black flex items-center justify-center transition-all duration-200 active:scale-95
              ${cell === 'X' ? 'text-emerald-500' : ''} 
              ${cell === 'O' ? 'text-rose-500' : ''} 
              ${!cell && !winner ? 'hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer' : 'cursor-default'} 
            `}
          >
            {cell}
          </button>
        ))}
      </div>
      <button
        onClick={() => setBoard(Array(9).fill(null))}
        className="mt-6 px-5 py-2 bg-zinc-800 text-zinc-200 text-xs hover:bg-zinc-700 rounded-full font-mono flex items-center gap-2 shadow-lg border border-zinc-700"
      >
        <RotateCcw size={14} /> RESET
      </button>
    </div>
  );
};

const RockPaperScissors = () => {
  const [result, setResult] = useState(null);
  const choices = ['ROCK', 'PAPER', 'SCISSORS'];

  const play = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    let res = '';
    if (choice === computer) res = 'DRAW';
    else if (
      (choice === 'ROCK' && computer === 'SCISSORS') ||
      (choice === 'PAPER' && computer === 'ROCK') ||
      (choice === 'SCISSORS' && computer === 'PAPER')
    ) res = 'WIN';
    else res = 'LOSE';
    setResult({ choice, computer, res });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xs">
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {choices.map(c => (
          <button key={c} onClick={() => play(c)} className="px-3 py-2 bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 hover:border-emerald-500 active:scale-95 transition-all rounded-lg text-xs font-mono">
            {c}
          </button>
        ))}
      </div>
      {result && (
        <div className="text-center font-mono border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 w-full">
          <div className="text-[10px] text-zinc-400 mb-1">RESULT</div>
          <div className="flex justify-between mb-1 text-xs">
            <span>YOU: <span className="text-emerald-500 font-bold">{result.choice}</span></span>
            <span>CPU: <span className="text-rose-500 font-bold">{result.computer}</span></span>
          </div>
          <div className={`text-base font-bold ${result.res === 'WIN' ? 'text-emerald-500' : result.res === 'LOSE' ? 'text-rose-500' : 'text-amber-500'}`}>
            YOU {result.res}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Animations ---

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } }
};

// --- UI Components ---

const TypingEffect = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let timeout;
    if (displayedText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, 40 + Math.random() * 30);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, text]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <span className="font-mono break-words">
      {displayedText}
      <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100 text-emerald-600 dark:text-emerald-500`}>_</span>
    </span>
  );
};

const SectionHeader = ({ title, count }) => (
  <motion.h2 variants={fadeInUp} className="text-xs font-bold tracking-widest text-zinc-500 dark:text-zinc-400 uppercase mb-6 sm:mb-8 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-2.5">
    <div className="flex items-center gap-1.5 min-w-0">
      <span className="text-emerald-600 dark:text-emerald-500 font-mono">./</span>
      <span className="text-zinc-900 dark:text-zinc-100 tracking-wider font-mono truncate">{title}</span>
    </div>
    {count && (
      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 shrink-0 ml-2">
        [{count}]
      </span>
    )}
  </motion.h2>
);

const ThemeToggle = ({ isDark, toggle }) => (
  <button
    onClick={toggle}
    className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 p-2 sm:p-2.5 rounded-full bg-zinc-100/90 dark:bg-zinc-900/90 backdrop-blur-md text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shadow-lg border border-zinc-200 dark:border-zinc-800"
    aria-label="Toggle Dark Mode"
  >
    {isDark ? <Sun size={17} /> : <Moon size={17} />}
  </button>
);

const downloadResumePdf = () => {
  const link = document.createElement("a");
  link.href = CONFIG.resumeUrl;
  link.download = "Azeem_Sanusi_resume.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const CvActionButtons = ({ variant = "default", className = "" }) => {
  if (variant === "compact") {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-1.5 ${className}`}>
        <a
          href={CONFIG.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono text-xs font-semibold transition-all active:scale-95"
          title="Open resume in a new tab"
        >
          <ExternalLink size={12} />
          <span>VIEW_CV.PDF</span>
        </a>
        <a
          href={CONFIG.resumeUrl}
          download="Azeem_Sanusi_resume.pdf"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 rounded-lg font-mono text-xs font-semibold transition-all active:scale-95 group"
          title="Download resume"
        >
          <FileText size={13} className="text-emerald-600 dark:text-emerald-400" />
          <span>DOWNLOAD_CV.PDF</span>
          <Download size={12} className="group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row gap-2.5 ${className}`}>
      <a
        href={CONFIG.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex-1 inline-flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 font-mono text-xs font-bold rounded-xl shadow-sm transition-all active:scale-[0.98] border border-zinc-200 dark:border-zinc-800 group"
        title="Open resume in a new tab"
      >
        <div className="flex items-center gap-2.5">
          <FileText size={15} className="text-emerald-600 dark:text-emerald-400" />
          <span>VIEW_CV [PDF]</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100">
          <span className="text-[10px] uppercase opacity-70 tracking-wider hidden xs:inline">OPEN_IN_TAB</span>
          <ExternalLink size={13} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </a>

      <a
        href={CONFIG.resumeUrl}
        download="Azeem_Sanusi_resume.pdf"
        className="relative flex-1 inline-flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 hover:bg-emerald-600 dark:hover:bg-emerald-400 dark:hover:text-zinc-950 font-mono text-xs font-bold rounded-xl shadow-md transition-all active:scale-[0.98] border border-zinc-800 dark:border-zinc-200 group"
        title="Download resume"
      >
        <div className="flex items-center gap-2.5">
          <Download size={15} />
          <span>DOWNLOAD_CV [PDF]</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100">
          <span className="text-[10px] uppercase opacity-70 tracking-wider hidden xs:inline">RESUME</span>
          <Download size={13} className="group-hover:translate-y-0.5 transition-transform" />
        </div>
      </a>
    </div>
  );
};

// --- Mobile-Optimized Project Item ---

const ProjectItem = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      className="group relative border border-zinc-200 dark:border-zinc-800/80 hover:border-emerald-500/50 bg-zinc-100/40 dark:bg-zinc-900/30 hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60 rounded-xl p-4 sm:p-6 transition-all duration-300 shadow-sm hover:shadow-md"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 mb-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
              ~ {project.liveStatus}
            </span>
          </div>
          <h3 className="text-zinc-900 dark:text-zinc-100 font-bold font-mono text-lg sm:text-2xl tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors break-words">
            {project.title}
          </h3>
        </div>

        {/* Links */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-200/70 dark:bg-zinc-800/70 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="View Source Code"
            >
              <Github size={15} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 text-xs font-mono font-bold hover:bg-emerald-700 dark:hover:bg-emerald-400 active:scale-95 transition-all shadow-sm"
            >
              <span>DEMO</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>

      {/* Tagline */}
      <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-medium mb-3">
        {project.tagline}
      </p>

      {/* The problem */}
      {project.problem && (
        <div className="mb-3.5 rounded-r-lg border-l-2 border-amber-500/70 bg-amber-500/5 py-2 pl-3 pr-2">
          <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-amber-700 dark:text-amber-500 uppercase mb-1">
            THE_PROBLEM
          </div>
          <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed">
            {project.problem}
          </p>
        </div>
      )}

      {/* Metrics — capped at 3 for glanceability, rest live in CV */}
      {project.metricBadges && (
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3.5">
          {project.metricBadges.slice(0, 3).map((badge, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-[10px] sm:text-[11px] font-mono px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-zinc-200/80 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 font-semibold"
            >
              ~ {badge}
            </span>
          ))}
        </div>
      )}

      {/* What I built */}
      {project.description && (
        <>
          <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase mb-1">
            WHAT_I_BUILT
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-3 font-light">
            {project.description}
          </p>
        </>
      )}

      {/* Outcome */}
      {project.outcome && (
        <div className="flex items-start gap-2 mb-3.5">
          <span className="text-emerald-500 font-bold shrink-0">↳</span>
          <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed">
            <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase mr-1.5">
              OUTCOME:
            </span>
            {project.outcome}
          </p>
        </div>
      )}

      {/* System Specs Expandable */}
      {project.architectureSpecs && (
        <div className="mb-3.5">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors py-1.5 px-2 -ml-2 rounded-lg hover:bg-emerald-500/5"
          >
            <span>{isExpanded ? "[-] HIDE_SYSTEM_SPECS" : "[+] HOW_I_SOLVED_IT"}</span>
            <ChevronDown size={14} className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden mt-2"
              >
                <div className="p-3 sm:p-4 rounded-xl bg-zinc-200/50 dark:bg-zinc-950/60 border border-zinc-300/80 dark:border-zinc-800 space-y-2 font-mono text-[11px] sm:text-xs text-zinc-700 dark:text-zinc-300">
                  <div className="text-[9px] sm:text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 tracking-wider mb-1 flex items-center gap-1.5">
                    <ShieldCheck size={12} />
                    <span>SOLUTION_&_ARCHITECTURE:</span>
                  </div>
                  {project.architectureSpecs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-emerald-500 font-bold shrink-0">~</span>
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/60">
        {project.stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-[9px] sm:text-[10px] font-mono rounded bg-zinc-200/60 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border border-zinc-300/50 dark:border-zinc-800"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

// --- Compact Archive Row (glanceable) ---

const ArchiveRow = ({ project }) => (
  <a
    href={project.demo || project.github || "#projects-section"}
    target={project.demo || project.github ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="group flex items-center justify-between gap-3 px-3.5 sm:px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-900/30 hover:border-emerald-500/50 hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60 transition-all"
  >
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
          {project.title}
        </span>
        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-700 uppercase">
          {project.category}
        </span>
      </div>
      <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
        {project.tagline}
      </p>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      <span className="hidden sm:inline text-[10px] font-mono text-zinc-400">
        {project.metricBadges?.[0] || project.liveStatus}
      </span>
      <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-emerald-500 transition-colors" />
    </div>
  </a>
);

// --- Career Experience Timeline ---

const ExperienceSection = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-30px" }}
    variants={staggerContainer}
    className="mb-20 sm:mb-24"
  >
    <SectionHeader title="EXPERIENCE_&_ROLES" count="LEAD_ARCHITECT" />
    <div className="space-y-8 sm:space-y-10">
      {EXPERIENCES.map((exp, idx) => (
        <motion.div
          key={idx}
          variants={fadeInUp}
          className="relative pl-4 sm:pl-6 border-l-2 border-zinc-300 dark:border-zinc-800 hover:border-emerald-500 transition-colors"
        >
          <div className="absolute -left-[7px] sm:-left-[9px] top-1.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-zinc-100 dark:bg-zinc-900 border-2 border-emerald-500" />

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 mb-1">
            <h3 className="text-sm sm:text-lg font-bold font-mono text-zinc-900 dark:text-zinc-100 break-words">
              {exp.role} <span className="text-emerald-600 dark:text-emerald-400 font-medium">@ {exp.company}</span>
            </h3>
            <span className="text-[11px] sm:text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
              {exp.period ? `${exp.period} · ` : ""}{exp.type}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light mb-2.5">
            {exp.summary}
          </p>

          {exp.highlights.length > 0 && (
            <ul className="space-y-1.5 text-xs sm:text-sm font-mono text-zinc-700 dark:text-zinc-300">
              {exp.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">~</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  </motion.section>
);

// --- Command Palette ---

const CommandPalette = ({ isOpen, onClose, isDark, toggleTheme, onOpenGame, onFilterProjects }) => {
  if (!isOpen) return null;

  const commands = [
    { id: 'view-cv', label: '> View CV / Resume [PDF]', action: () => { window.open(CONFIG.resumeUrl, '_blank', 'noopener,noreferrer'); }, icon: ExternalLink },
    { id: 'download-cv', label: '> Download CV / Resume [PDF]', action: downloadResumePdf, icon: Download },
    { id: 'projects', label: '> Filter: Production SaaS APIs', action: () => onFilterProjects('PRODUCTION_SAAS'), icon: Server },
    { id: 'fullstack', label: '> Filter: Full-Stack & Apps', action: () => onFilterProjects('FULL_STACK_SAAS'), icon: Code2 },
    { id: 'theme', label: '> Toggle Dark/Light Theme', action: toggleTheme, icon: isDark ? Sun : Moon },
    { id: 'email', label: '> Send Direct Email', action: () => window.open(`mailto:${CONFIG.email}`), icon: Mail },
    { id: 'github', label: '> Open GitHub Profile', action: () => window.open(CONFIG.social.github), icon: Github },
    { id: 'linkedin', label: '> Open LinkedIn Profile', action: () => window.open(CONFIG.social.linkedin), icon: Linkedin },
    { id: 'snake', label: '> Play Snake Terminal Game', action: () => onOpenGame('snake'), icon: Gamepad2 },
    { id: 'tictactoe', label: '> Play Tic-Tac-Toe', action: () => onOpenGame('tictactoe'), icon: Gamepad2 },
    { id: 'rps', label: '> Play Rock Paper Scissors', action: () => onOpenGame('rps'), icon: Gamepad2 }
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-zinc-950/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <Search size={16} className="text-zinc-400 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Type a command or filter..."
            className="flex-1 bg-transparent focus:outline-none text-zinc-800 dark:text-zinc-200 font-mono text-xs sm:text-sm"
          />
          <div className="text-[10px] text-zinc-400 px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded">ESC</div>
        </div>
        <div className="py-2 max-h-72 overflow-y-auto">
          <div className="px-3.5 py-1.5 text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">Available Commands</div>
          {commands.map((cmd) => (
            <button
              key={cmd.id}
              onClick={() => { cmd.action(); onClose(); }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 text-zinc-700 dark:text-zinc-300 transition-colors text-left group"
            >
              <cmd.icon size={15} className="group-hover:stroke-emerald-600 dark:group-hover:stroke-emerald-400 shrink-0" />
              <span className="font-mono text-xs sm:text-sm truncate">{cmd.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// --- Neural Uplink (AI Terminal) ---

const NeuralUplink = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { role: 'system', text: 'NEURAL_UPLINK ESTABLISHED. ASK ABOUT THE MCOM ECOSYSTEM, PAYMENTS, LANDMAKA, SOUGHT, LISTANK, OR DOWNLOAD MY CV.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await callGemini(userMsg);

    setHistory(prev => [...prev, { role: 'system', text: response }]);
    setIsLoading(false);
  };

  return (
    <motion.div variants={fadeInUp} className="border-t border-zinc-200 dark:border-zinc-800/80 py-8 mb-20 sm:mb-24">
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-500 font-bold tracking-widest text-xs uppercase">
          <Cpu size={14} />
          <span>NEURAL_UPLINK [AI ASSISTANT]</span>
        </div>
        <span className="text-[9px] font-mono text-zinc-400">STATUS: ACTIVE</span>
      </div>

      <div className="bg-zinc-100 dark:bg-zinc-900/60 p-3 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 font-mono text-xs h-56 sm:h-64 flex flex-col shadow-inner">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2.5 mb-3 pr-1">
          {history.map((msg, idx) => (
            <div key={idx} className={`${msg.role === 'user' ? 'text-zinc-500 dark:text-zinc-400' : 'text-zinc-800 dark:text-zinc-200'} leading-relaxed`}>
              <span className="mr-1.5 opacity-50 font-bold">{msg.role === 'user' ? '>' : '#'}</span>
              <span>{msg.text}</span>
            </div>
          ))}
          {isLoading && (
            <div className="text-emerald-600 dark:text-emerald-500 animate-pulse">
              <span className="mr-1.5">#</span> PROCESSING_QUERY...
            </div>
          )}
        </div>

        <div className="flex gap-2 items-center border-t border-zinc-200 dark:border-zinc-800 pt-2.5">
          <span className="text-emerald-600 dark:text-emerald-500 font-bold">{'>'}</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about Central Hub Solution, Listank, payments, Landmaka..."
            className="bg-transparent flex-1 focus:outline-none text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600 text-xs font-mono min-w-0"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="text-xs font-mono font-bold bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-1 shrink-0"
          >
            <span>SEND</span>
            <Sparkles size={11} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Game Modal Window ---

const GameWindow = ({ game, onClose }) => {
  if (!game) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/90 backdrop-blur-sm p-3 sm:p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden"
      >
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-zinc-300 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-800">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 truncate">
            <TerminalIcon size={13} />
            <span>CONSOLE: {game.toUpperCase()}</span>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-rose-500 transition-colors p-1">
            <X size={17} />
          </button>
        </div>
        <div className="p-3 sm:p-6 flex justify-center items-center min-h-[260px]">
          {game === 'snake' && <SnakeGame />}
          {game === 'tictactoe' && <TicTacToe />}
          {game === 'rps' && <RockPaperScissors />}
        </div>
      </motion.div>
    </div>
  );
};

// --- System Logs ---

const SystemLogs = () => (
  <motion.div variants={fadeInUp} className="mb-20 sm:mb-24">
    <SectionHeader title="SYSTEM_PRODUCTION_LOGS" count="VERIFIED" />
    <div className="font-mono text-[11px] sm:text-xs space-y-2 text-zinc-500 bg-zinc-100 dark:bg-zinc-900/30 p-3 sm:p-4 rounded-xl border-l-2 border-emerald-500 overflow-x-auto">
      {SYSTEM_LOGS.map((log) => (
        <div key={log.id} className="flex flex-col sm:flex-row sm:gap-3 leading-relaxed">
          <span className="opacity-50 shrink-0">[{log.timestamp}]</span>
          <span className={`font-bold shrink-0 w-16 sm:w-20 ${log.level === 'SUCCESS' ? 'text-emerald-600 dark:text-emerald-500' :
            log.level === 'WARN' ? 'text-amber-600 dark:text-amber-500' : 'text-blue-600 dark:text-blue-500'
            }`}>
            {log.level}
          </span>
          <span className="text-zinc-700 dark:text-zinc-300">{log.message}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

// --- Main Application Component ---

const App = () => {
  const [isDark, setIsDark] = useState(true);
  const [isCmdKOpen, setIsCmdKOpen] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [activeGame, setActiveGame] = useState(null);
  const [projectCategory, setProjectCategory] = useState("ALL");
  const [showArchive, setShowArchive] = useState(false);

  useKonamiCode(() => {
    setMatrixMode(prev => !prev);
    if (!matrixMode) setIsDark(true);
  });

  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCmdKOpen((open) => !open);
      }
      if (e.key === 'Escape') {
        setIsCmdKOpen(false);
        setActiveGame(null);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const matrixStyles = matrixMode ? {
    filter: 'sepia(100%) hue-rotate(90deg) saturate(300%) contrast(110%)',
    fontFamily: '"Courier New", Courier, monospace',
    textShadow: '0 0 5px #0f0'
  } : {};

  const featuredVisible = PROJECTS.filter(p =>
    p.featured && (projectCategory === "ALL" || p.category === projectCategory)
  );

  const archiveVisible = PROJECTS.filter(p =>
    !p.featured && (projectCategory === "ALL" || p.category === projectCategory)
  );

  const archivedCount = PROJECTS.filter(p => !p.featured).length;

  const categories = [
    { id: "ALL", label: "ALL_PROJECTS" },
    { id: "PRODUCTION_SAAS", label: "PRODUCTION_SAAS" },
    { id: "LOYALTY_FINTECH", label: "LOYALTY_&_FINTECH" },
    { id: "FULL_STACK_SAAS", label: "FULL_STACK" },
    { id: "BACKEND_&_SYSTEMS", label: "BACKEND_&_SYSTEMS" },
    { id: "CONTRACT_WORKS", label: "CONTRACT_WORKS" }
  ];

  return (
    <div className={`${isDark ? "dark" : ""} ${matrixMode ? "matrix-active" : ""}`}>
      <div
        className="min-h-screen transition-colors duration-300 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-200 font-mono relative overflow-x-hidden"
        style={matrixStyles}
      >
        <ThemeToggle isDark={isDark} toggle={() => setIsDark(!isDark)} />

        <CommandPalette
          isOpen={isCmdKOpen}
          onClose={() => setIsCmdKOpen(false)}
          isDark={isDark}
          toggleTheme={() => setIsDark(!isDark)}
          onOpenGame={setActiveGame}
          onFilterProjects={(cat) => setProjectCategory(cat)}
        />

        <GameWindow game={activeGame} onClose={() => setActiveGame(null)} />

        {/* Background Grid Pattern */}
        <div
          className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${isDark ? '#27272a' : '#e4e4e7'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? '#27272a' : '#e4e4e7'} 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Background Subtle Radial Glow */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(16,185,129,0.035) 0%, rgba(0,0,0,0) 60%)'
          }}
        />

        <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-24">

          {/* HERO SECTION */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mb-16 sm:mb-24"
          >
            <motion.div variants={fadeInUp} className="mb-3.5 text-emerald-600 dark:text-emerald-500 font-bold tracking-widest text-[11px] sm:text-xs uppercase flex flex-wrap justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>OPEN_TO_ROLES // REMOTE_READY</span>
              </div>
              <div className="hidden sm:flex gap-1.5 text-[10px] text-zinc-400 items-center">
                <Command size={10} />
                <span>+ K for actions</span>
              </div>
            </motion.div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-2 sm:mb-3 text-zinc-900 dark:text-zinc-100 break-words">
              <TypingEffect text={CONFIG.name} />
            </h1>

            <motion.p variants={fadeInUp} className="text-sm sm:text-xl text-zinc-700 dark:text-zinc-300 font-semibold mb-1.5">
              {CONFIG.role}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-mono mb-5 leading-normal">
              {CONFIG.subRole} · {CONFIG.location}
            </motion.p>

            {/* Direct contact strip */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5 text-[11px] sm:text-xs font-mono">
              <a
                href={`mailto:${CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                title="Email"
              >
                <Mail size={12} className="shrink-0" />
                <span>{CONFIG.email}</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
              <a
                href={`tel:${CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                title="Call"
              >
                <Phone size={12} className="shrink-0" />
                <span>{CONFIG.phone}</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
              <a
                href={CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                title="GitHub"
              >
                <Github size={12} className="shrink-0" />
                <span>{CONFIG.social.githubLabel}</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
              <a
                href={CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={12} className="shrink-0" />
                <span>{CONFIG.social.linkedinLabel}</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500">
                <MapPin size={12} className="shrink-0" />
                <span>{CONFIG.location}</span>
              </span>
            </motion.div>

            {/* Metrics Grid — 3 glanceable proofs */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-2 sm:gap-3 my-5">
              {METRIC_BADGES.map((b, i) => (
                <div key={i} className="p-2.5 sm:p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-sm sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono truncate">
                    {b.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mt-0.5 truncate">
                    {b.label}
                  </div>
                  <div className="text-[8px] sm:text-[9px] text-zinc-400 dark:text-zinc-500 truncate mt-0.5">
                    {b.sub}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <CvActionButtons className="flex-1" />
              <a
                href="#projects-section"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-800 transition-colors active:scale-[0.98]"
              >
                <span>EXPLORE_PROJECTS</span>
                <ChevronDown size={14} />
              </a>
            </motion.div>
          </motion.section>

          {/* ABOUT SECTION */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={staggerContainer}
            className="mb-20 sm:mb-24"
          >
            <SectionHeader title="ABOUT_ME" count="SYNERGIFY_LEAD" />
            <motion.p variants={fadeInUp} className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-xs sm:text-base font-normal">
              {SECTIONS.about}
            </motion.p>
          </motion.section>

          {/* WORK EXPERIENCE */}
          <ExperienceSection />

          {/* PROJECTS SECTION */}
          <motion.section
            id="projects-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={staggerContainer}
            className="mb-20 sm:mb-24"
          >
            <SectionHeader title={showArchive ? "ALL_SYSTEMS_&_ARCHIVE" : "FEATURED_SYSTEMS"} count={showArchive ? `${featuredVisible.length + archiveVisible.length}_LOADED` : `${featuredVisible.length}_FEATURED`} />

            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light mb-5 -mt-3">
              {showArchive
                ? "Full archive: Synergify products up top, then independent and client work as quick-scan rows."
                : "Synergify products first, then independent work. Each card covers the problem, what I built and what changed."}
            </p>

            {/* Category Filter Pills (Scrollable on Mobile) — only in archive mode */}
            {showArchive && (
              <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setProjectCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all shrink-0 active:scale-95 ${projectCategory === cat.id
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                      }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}

            {/* Featured Projects List */}
            <div className="space-y-4 sm:space-y-6">
              {featuredVisible.map((project) => (
                <ProjectItem key={project.id} project={project} />
              ))}
              {featuredVisible.length === 0 && (
                <p className="text-xs font-mono text-zinc-500 text-center py-4">
                  No featured projects in this category — try ALL_PROJECTS.
                </p>
              )}
            </div>

            {/* Archive Toggle */}
            <div className="mt-8 text-center">
              {!showArchive ? (
                <button
                  onClick={() => setShowArchive(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-800 transition-all active:scale-[0.98]"
                >
                  <span>VIEW_ARCHIVE [+{archivedCount} MORE_SYSTEMS]</span>
                  <ChevronDown size={14} />
                </button>
              ) : (
                <div className="space-y-5">
                  <div className="pt-2">
                    <div className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 uppercase mb-3">
                      ── ARCHIVE · {archiveVisible.length} MORE ──
                    </div>
                    <div className="space-y-2 text-left">
                      {archiveVisible.map((project) => (
                        <ArchiveRow key={project.id} project={project} />
                      ))}
                      {archiveVisible.length === 0 && (
                        <p className="text-xs font-mono text-zinc-500 text-center py-4">
                          No archived projects in this category — try ALL_PROJECTS.
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => { setShowArchive(false); setProjectCategory("ALL"); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
                  >
                    <ChevronUp size={14} />
                    <span>SHOW_LESS</span>
                  </button>
                </div>
              )}
            </div>
          </motion.section>

          {/* TECH STACK */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={staggerContainer}
            className="mb-20 sm:mb-24"
          >
            <SectionHeader title="TECHNICAL_SKILLS_MATRIX" count="CORE_STACK" />
            <div className="grid gap-4 sm:gap-5">
              {SECTIONS.skills.map((group, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="p-3.5 sm:p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/30 border border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2.5">
                    <group.icon size={14} />
                    <span>{group.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-mono rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* SYSTEM LOGS */}
          <SystemLogs />

          {/* GEAR MANIFEST */}
          <motion.div variants={fadeInUp} className="mb-20 sm:mb-24">
            <SectionHeader title="SYSTEM_GEAR_MANIFEST" count="SPECS" />
            <div className="bg-zinc-900 text-zinc-300 p-3.5 sm:p-5 rounded-xl text-[11px] sm:text-sm font-mono overflow-x-auto border border-zinc-800 shadow-inner">
              <pre>{JSON.stringify(GEAR, null, 2)}</pre>
            </div>
          </motion.div>

          {/* AI NEURAL UPLINK */}
          <NeuralUplink />

          {/* CONTACT & CV DOWNLOAD */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            variants={staggerContainer}
            className="mb-20 sm:mb-24"
          >
            <SectionHeader title="INITIATE_CONTACT" count="OPEN_TO_ROLES" />

            <div className="mb-4 sm:mb-6">
              <CvActionButtons />
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3">
              <a
                href={`mailto:${CONFIG.email}`}
                className="p-3.5 sm:p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono min-w-0">
                    <div className="text-zinc-400 text-[10px]">DIRECT_EMAIL</div>
                    <div className="text-zinc-800 dark:text-zinc-200 font-bold truncate">{CONFIG.email}</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
              </a>

              <a
                href={CONFIG.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 sm:p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MessageCircle size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono min-w-0">
                    <div className="text-zinc-400 text-[10px]">WHATSAPP_CHAT</div>
                    <div className="text-zinc-800 dark:text-zinc-200 font-bold truncate">{CONFIG.phone}</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
              </a>

              <a
                href={CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 sm:p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono min-w-0">
                    <div className="text-zinc-400 text-[10px]">GITHUB_SOURCE</div>
                    <div className="text-zinc-800 dark:text-zinc-200 font-bold truncate">{CONFIG.social.githubLabel}</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
              </a>

              <a
                href={CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 sm:p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-xs font-mono min-w-0">
                    <div className="text-zinc-400 text-[10px]">LINKEDIN_CONNECT</div>
                    <div className="text-zinc-800 dark:text-zinc-200 font-bold truncate">{CONFIG.social.linkedinLabel}</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
              </a>
            </div>
          </motion.section>

          {/* FOOTER */}
          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t border-zinc-200 dark:border-zinc-900 pt-6 sm:pt-8 mt-10 sm:mt-12 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-500 dark:text-zinc-600 font-mono gap-3.5 text-center sm:text-left"
          >
            <div>
              © {new Date().getFullYear()} {CONFIG.name}. All backend systems operational.
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <CvActionButtons variant="compact" />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span>available_for_hire = <span className="text-emerald-600 dark:text-emerald-400">true</span></span>
              </div>
            </div>
          </motion.footer>

        </main>
      </div>
    </div>
  );
};

export default App;
