# Muhammad Usman Khan — Portfolio Data

> Consolidated portfolio reference for Claude AI, compiled from the live portfolio (`src/data/*.json`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/projects/[slug]/page.tsx`, `README.md`) and `cv.md`. All 7 internal documents in `caseStudies/` are aligned with these facts and remain unpublished and gitignored.

---

## 1. Profile & Contact

| Field | Value |
| :--- | :--- |
| **Name** | Muhammad Usman Khan |
| **Title** | Software Engineer (Full-Stack Software Engineer) |
| **Headline** | Software Engineer designing reliable systems, backend architectures, and AI-powered products. |
| **Intro** | I approach software from first principles—turning complex business requirements into maintainable architectures, sound data models, and production-ready systems. I care as much about technical trade-offs, data integrity, and code quality as I do about shipping. |
| **Founder Note** | Co-founder of Ronaq Store and Dir Food |
| **Availability** | Open to remote roles, and to relocation with visa sponsorship (Europe, Gulf, North America). |
| **Location** | Lahore, Pakistan |
| **Education** | BS Computer Science, University of Malakand (2023) |
| **Email** | usmanbscs18@gmail.com |
| **WhatsApp** | 0348 489 4115 |
| **GitHub** | https://github.com/usman-khan-dev |
| **LinkedIn** | https://linkedin.com/in/usmanbscs17 |
| **X / Twitter** | https://x.com/progrmrusman |
| **Portfolio Site URL** | https://usman-khan-dev.vercel.app |
| **CV Download URL** | `/cv.pdf` |
| **SEO Title** | Muhammad Usman Khan \| Software Engineer |
| **SEO Description** | Software engineer focused on system design, backend architecture, production reliability, and LLM-powered products built with Next.js, NestJS, and PostgreSQL. |
| **SEO Keywords** | Muhammad Usman Khan, Usman Khan, Software Engineer, Full-Stack Software Engineer, Next.js, NestJS, TypeScript, PostgreSQL, AI Engineer, SaaS, Lahore, Pakistan |
| **Contact CTA** | I’m open to software engineering roles and to building products for clients. The quickest way to reach me is email. |

### Professional Summary (from CV)
I'm a software engineer from Lahore, Pakistan with 2+ years of professional experience designing and building web, mobile, and desktop systems. I approach software from first principles—turning complex business requirements into maintainable architectures, sound database models, and reliable production systems. I started as a frontend intern, progressed into owning backend architectures and core domain invariants, and now I'm building two products as co-founder. I care about clean modular design (SOLID, DRY, KISS), database transactions and tenant isolation, and pragmatic trade-offs—and I've built LLM features into my products, like letting customers search in plain words instead of using filters, while keeping core accounting deterministic.

---

## 2. Engineering Approach (`src/data/approach.json`)

1. **System Design & Architecture**
   - *Summary:* Design multi-tenant backends, relational data models, and API contracts around core domain invariants so systems scale cleanly and stay adaptable as requirements evolve.
   - *In practice:* Applied in Ronaq Store (4-role PostgreSQL RLS, immutable stock and cash ledgers) and DoneOTC (modular fintech API and database-driven fee engine).
2. **Software Engineering Principles**
   - *Summary:* Apply SOLID, DRY, KISS, and clear separation of concerns across modular services, typed validation boundaries, and reusable patterns so codebases remain readable and easy to change.
   - *In practice:* Enforced across NestJS/TypeScript backends, build-time schema validation, and shared cross-platform frontends.
3. **Engineering Judgment & Trade-offs**
   - *Summary:* Evaluate alternatives and choose pragmatic, domain-fit designs that balance complexity, performance, cost, and maintainability rather than over-engineering.
   - *In practice:* Derived credit balances on read instead of mutable balance columns, paired SQL pre-filtering with pgvector for exact-budget semantic search, and used server-validated WhatsApp order-intents instead of forced card checkout in Lower Dir.
4. **Production Engineering**
   - *Summary:* Design for real operational failure modes with ACID transactions, row-level locking, idempotency, security boundaries, automated testing, request tracing, and explicit error handling.
   - *In practice:* Built two-phase row locking and idempotency keys in Ronaq Store, raw-body HMAC webhook verification and request tracing in DoneOTC, and restart-safe Redis/Bull timers in Karaoke Venue POS.
5. **AI-Augmented Software Engineering**
   - *Summary:* Combine engineering fundamentals and independent technical judgment with agentic coding workflows (Cursor, Claude Code, Google Antigravity)—breaking complex requirements into well-scoped tasks, supplying architectural direction and context, using multiple models/agents effectively, and rigorously reviewing, debugging, and validating generated code to preserve security, quality, and architectural consistency.
   - *In practice:* Accelerated delivery across Ronaq Store and Dir Food while retaining full ownership of architecture and domain invariants—keeping financial/inventory math 100% deterministic and shipping guardrailed LLM copy, semantic search, and a RAG storefront chatbot.

---

## 3. Languages & Availability

- **Spoken Languages:** English, Urdu, Pashto
- **Location & Availability:** Based in Lahore, Pakistan. Open to remote roles, and to relocation with visa sponsorship (Europe, Gulf, North America).

---

## 4. Technical Skills

### Portfolio Site Skill Groups (`src/data/skills.json`)

| Group | Items |
| :--- | :--- |
| **System design & architecture** | Application architecture, Database modeling, API design, Multi-tenancy (RLS), Architectural trade-offs, Modularity |
| **Backend engineering** | Node.js, NestJS, Express.js, REST APIs, Authentication & authorization, ACID transactions & locking |
| **Frontend & cross-platform** | React, Next.js, TypeScript, React Native, Electron / Tauri / Capacitor, Responsive interfaces |
| **Databases & storage** | PostgreSQL, Prisma, MongoDB, Redis, pgvector, S3 / Cloudflare R2 |
| **AI integration** | LLM API integration, Structured outputs, Guardrails, Embeddings, Semantic search, RAG, Chatbots, LangChain, LangGraph |
| **Production & engineering practices** | Clean code (SOLID, DRY, KISS), Security & error handling, Testing & debugging, Request tracing, AI-augmented engineering (agentic workflows & code validation), Cursor, Claude Code & Google Antigravity |

### Full Technical Stack (from `cv.md` & live portfolio)

- **System Design & Engineering:** Application architecture, database modeling, API design, multi-tenancy (RLS), SOLID / DRY / KISS, clean modular code, ACID transactions & row locking, security, error handling, AI-augmented engineering (agentic workflows, task decomposition, architectural direction, and code validation using Cursor, Claude Code, and Google Antigravity)
- **Languages:** TypeScript, JavaScript (ES6+), SQL, HTML5, CSS3
- **Frontend, Mobile & Desktop:** Next.js, React, React Native & Expo, Electron, Tauri (desktop wrapper), Capacitor (Android), Serwist (PWA), Tailwind CSS, NativeWind, shadcn/ui, Radix UI, Base UI, Material UI, Redux Toolkit, Zustand, TanStack Query / Table / Form, React Hook Form, Zod, `next-intl`, `i18next`
- **Backend & APIs:** NestJS, Node.js, Express.js, REST APIs, Swagger / OpenAPI, Socket.IO, Bull queues with Redis, cron scheduling
- **Databases & Storage:** PostgreSQL (including row-level security and `pgvector`), Prisma ORM, MongoDB & Mongoose, Redis, AWS S3 (presigned URLs), S3-compatible storage (Cloudflare R2), DigitalOcean Spaces, Sharp image optimization
- **AI Integration:** LLM API integration, structured outputs, guardrails, embeddings, vector search, semantic search, RAG, chatbots, LangChain, LangGraph (AI product descriptions and WhatsApp copy, semantic product search with embeddings and pgvector, and a RAG-based storefront chatbot in Ronaq Store), plus on-device OCR (`tesseract.js` WASM) and camera barcode scanning (`html5-qrcode`)
- **Integrations & Hardware:** Stripe and Stripe Identity, third-party KYC/KYB verification, settlement rail APIs, Firebase Cloud Messaging, Resend, SendGrid, Twilio SMS, Sentry, Puppeteer PDF generation, ESC/POS thermal printers (USB, Serial, LAN), WebRTC
- **Testing, Security & Tooling:** Vitest, Jest, Playwright, Cypress, Docker, Git & GitHub, GitHub Actions, PM2, JWT & Passport, NextAuth.js, CASL role-based access control, HMAC webhook verification, request tracing with `nestjs-cls`
- **Web3:** Frontend Web3 integration using `wagmi`, `viem`, and `web3.js` (project work on Ferrum Network)

---

## 5. Work Experience (`src/data/experience.json` & `cv.md`)

### 1. Co-Founder / Full-Stack Engineer — Ronaq Store & Dir Food
- **Period:** Sep 2026 – Present
- **Points:**
  - Own system architecture, relational database design, domain invariants, and backend APIs across two multi-tenant products built with a co-founder (who focuses mainly on the UI), applying AI-augmented engineering workflows—decomposing complex requirements into scoped tasks, guiding coding agents with architectural context, and reviewing/validating generated code to maintain security and maintainability.
  - Architected **Ronaq Store**, a multi-tenant POS, serialized IMEI inventory, and storefront SaaS using PostgreSQL RLS, append-only financial ledgers, row-level locking, AI-powered product descriptions and WhatsApp copy, AI-powered semantic product search, and a RAG-based storefront chatbot.
  - Designed **Dir Food** for Tier-2/3 market constraints—pairing 4-gate self-serve publishing checks and strict tenant guards with server-validated WhatsApp order-intents instead of forced card payments.

### 2. Software Engineer — XISLABS
- **Period:** Jun 2024 – Jun 2026 (2 years)
- **Points:**
  - Progressed from frontend implementation to owning backend architectures, relational data models, and production reliability across fintech, POS, ERP, and mobile/desktop systems.
  - Built backend, API, and database layers for **DoneOTC** (fintech OTC platform for a Canada client, Nov 2025 – May 2026; remote maintenance until Jun 2026): third-party KYC/KYB flows, a database-driven fee engine that preserves historical billing accuracy, real-time quotes, settlement rail integrations, raw-body HMAC webhook verification, RBAC, request tracing, and PostgreSQL row-level security.
  - Built mobile and backend features for **Earful**, a React Native/Expo and NestJS voice-chat app with WebRTC peer audio, Redis/Socket.IO matching queues, and Stripe Identity/subscriptions.
  - Developed backoffice screens and APIs for **XPOS ERP** (multi-tenant inventory, invoicing, PDF generation) and worked on the Electron POS app and its backend for **Karaoke Venue POS** (room booking, food and beverage ordering, native ESC/POS thermal printing, and restart-safe Redis/Bull timers), plus **Campaign Estimator** and **Ferrum Network**.

### 3. Frontend Developer Intern — Intelliscence
- **Period:** Feb 2024 – May 2024
- **Points:**
  - Built **Fast Nexa**, a workflow web application in React and TypeScript featuring structured multi-step forms, real-time state, and reusable UI components.
  - Contributed to **SSL Timesheet**, a worker time-management application.

---

## 6. Selected Portfolio Projects (`src/data/projects.json` & `src/data/case-studies.json`)

### 1. Ronaq Store *(Featured — Case Study Page: `/projects/ronaq-store`)*
- **Slug:** `ronaq-store`
- **Category:** Multi-tenant B2B Retail ERP, POS & Marketplace
- **Status:** Live, 1 shop onboarded
- **Period:** Sep 2026 – Present
- **Live Link:** https://ronaqstores.com
- **Summary:** Multi-tenant POS, serialized IMEI inventory, and online storefront SaaS for mobile phone and electronics retailers across Web, PWA, Desktop, and Android.
- **My Contribution:** Co-founder. Designed the multi-tenant NestJS/PostgreSQL architecture with 4-role Row-Level Security, immutable stock/cash ledgers, derived Udhar credit balances to prevent drift, two-phase row locking and idempotency keys, on-device Tesseract.js OCR IMEI scanning, and LLM-powered features: AI product descriptions and WhatsApp copy, semantic product search (embeddings and pgvector), and a RAG-based storefront chatbot.
- **Tech Tags:** `Next.js`, `NestJS`, `TypeScript`, `PostgreSQL (RLS)`, `Prisma`, `LLM APIs`, `pgvector`, `Tauri`, `Capacitor`
- **Key Decisions & Trade-offs:**
  - *Derived Customer Udhar & Supplier Payables on read vs. mutable balance columns:* Keeps stock and cash ledgers append-only and computes balances from source transactions inside row locks so concurrency, partial refunds, or invoice reversals cannot cause drift.
  - *4-role PostgreSQL RLS alongside NestJS service filters:* Prevents fail-open tenant leaks and enforces column-level redaction of cost prices and IMEIs at the database boundary.
  - *Deterministic SQL pre-filtering + `pgvector` vs. pure vector search:* Extracts exact numeric/enum constraints (`BigInt` paisa price, PTA status, city) before pagination while ranking plain-word intent via embeddings.
  - *Deterministic accounting + guardrailed LLMs:* Keeps all currency math and ledgers 100% deterministic while wrapping AI copy, semantic search, and the RAG storefront chatbot in sanitized inputs, PTA-truthfulness validation, rate limits, and graceful fallbacks.
- **Demo Screenshots:** `/case-studies/ronaq-pos-inventory.svg`, `/case-studies/ronaq-ai-suite.svg` (sample UI with fake demo data).

### 2. DoneOTC *(Case Study Page: `/projects/doneotc`)*
- **Slug:** `doneotc`
- **Category:** Fintech OTC Trading & Treasury Platform
- **Status:** Pre-launch
- **Context:** Canada client project at XISLABS (Nov 2025 – May 2026; maintenance through Jun 2026)
- **Summary:** Over-the-counter fiat and digital asset platform with a customer portal, compliance back office, and core API for KYC/KYB onboarding, live quotes, currency exchanges, and settlements.
- **My Contribution:** Built backend, API, and frontend features across third-party KYC/KYB flows, a database-driven fee engine with immutable fee snapshots, counterparty management, settlement rail integrations, raw-body HMAC webhook verification, presigned AWS S3 document vault, request tracing, and PostgreSQL row-level security.
- **Tech Tags:** `NestJS`, `Next.js`, `TypeScript`, `PostgreSQL`, `Prisma`, `AWS S3`

### 3. Dir Food *(Case Study Page: `/projects/dir-food`)*
- **Slug:** `dir-food`
- **Category:** Hyperlocal Restaurant Discovery & WhatsApp Ordering
- **Status:** Live
- **Period:** Oct 2026 – Present
- **Live Link:** https://dir-food-web.vercel.app
- **Summary:** Multi-tenant restaurant directory and cash-on-delivery WhatsApp ordering platform for Lower Dir with English, Urdu, and Pashto support and an offline-capable admin PWA.
- **My Contribution:** Co-founder. Designed the dual-mode NestJS/PostgreSQL backend, live per-request DB tenant guards, restaurant and platform admin dashboards, 4-gate self-serve publishing readiness checks, localized area aliases, and server-validated WhatsApp order-intent handoffs tailored to cash-on-delivery.
- **Tech Tags:** `Next.js`, `NestJS`, `TypeScript`, `PostgreSQL`, `Prisma`, `Serwist PWA`, `S3-compatible storage (Cloudflare R2)`, `next-intl`
- **Key Decisions & Trade-offs:**
  - *Server-validated WhatsApp order-intents vs. forced card checkout:* Matches cash-on-delivery habits while still computing exact `BigInt` paisa totals and tracking structured order records on the server.
  - *Live DB tenant status check per request vs. JWT-only status:* Enforces read-only mode on suspended restaurants and blocks deactivated accounts immediately without waiting for token expiry.
  - *4-gate self-serve publishing readiness vs. manual review:* Prevents incomplete menus or missing delivery zones/hours while keeping onboarding self-serve.
  - *Dual-mode NestJS bootstrap + Cloudflare R2 with Sharp compression:* Runs identically on Vercel serverless and standalone Node while keeping food photos fast on low-bandwidth mobile connections.
- **Verified Engineering & Testing (`github.com/ronaqstore` `develop` branch):** 6 modular Prisma domain schemas (`tenant`, `menu`, `cuisine`, `delivery`, `orders`, `audit`), admin-generated storefront QR codes, 73 backend Vitest test files plus frontend unit tests (money arithmetic, deal parsing, UUIDs, session checks, QR codes), and automated `oxlint`/`knip`/`jscpd` quality gates.
- **Demo Screenshots:** `/case-studies/dir-food-discovery.svg`, `/case-studies/dir-food-whatsapp-admin.svg` (sample UI with fake demo data).

### 4. XPOS / ERP Platform *(Case Study Page: `/projects/xpos-erp`)*
- **Slug:** `xpos-erp`
- **Category:** Multi-tenant Retail & Restaurant ERP
- **Status:** Client project (2024–2025)
- **Context:** Built at XISLABS
- **Summary:** All-in-one multi-tenant POS, tablet/kiosk ordering system, and back-office ERP managing multi-company stores, deep product variants and modifiers, supply chain, and invoicing.
- **My Contribution:** Developed backoffice screens and APIs across the NestJS/MongoDB backend and Next.js backoffice, covering role-based dashboards, modular product/modifier catalog APIs, purchase and transfer orders, stock counts and valuations, real-time Socket.IO sync, and Puppeteer PDF invoicing.
- **Tech Tags:** `NestJS`, `Next.js`, `TypeScript`, `MongoDB`, `Socket.IO`, `Redux Toolkit`, `Puppeteer`

### 5. Karaoke Venue POS *(Case Study Page: `/projects/karaoke-pos`)*
- **Slug:** `karaoke-pos`
- **Category:** Desktop POS, Room Kiosk & Venue Platform
- **Status:** Live (desktop app)
- **Context:** Built at XISLABS
- **Summary:** Entertainment venue ecosystem connecting in-room Electron karaoke kiosks, front-desk desktop POS terminals, and a central backend with real-time room sync and hardware printing.
- **My Contribution:** Worked on the Electron POS app and its backend, implementing IPC-isolated USB/Serial/LAN ESC/POS thermal printing, room booking, food and beverage ordering, and Redis/Bull session timers persisted outside process memory to survive server restarts.
- **Tech Tags:** `Electron`, `React`, `NestJS`, `TypeScript`, `MongoDB`, `Redis & Bull`, `Socket.IO`, `ESC/POS`

### 6. Earful *(Case Study Page: `/projects/earful`)*
- **Slug:** `earful`
- **Category:** Anonymous Peer-Support Voice App
- **Status:** Not launched
- **Context:** Built at XISLABS
- **Summary:** Private 1-on-1 voice call mobile app pairing talkers and listeners anonymously while enforcing verified onboarding, real-time queue matching, and post-call safety reporting.
- **My Contribution:** Built mobile and backend features across the React Native/Expo app and NestJS backend, decoupling fast Redis speaker/listener queues from persistent MongoDB call records, alongside Socket.IO signaling, WebRTC voice calling, Firebase push notifications, and Stripe Identity verification.
- **Tech Tags:** `React Native`, `Expo`, `NestJS`, `TypeScript`, `WebRTC`, `Socket.IO`, `Redis`, `MongoDB`, `Stripe Identity`

### 7. Ferrum Network *(Case Study Page: `/projects/ferrum-network`)*
- **Slug:** `ferrum-network`
- **Category:** Web3 & Cross-Chain DeFi Suite
- **Status:** Client project
- **Context:** Built at XISLABS
- **Summary:** Cross-chain DeFi ecosystem featuring the Quantum Portal blockchain explorer, multi-chain wallet SDK, token staking, and MultiSwap.
- **My Contribution:** Frontend Web3 integration across DeFi apps and the blockchain explorer, migrating legacy web3.js flows to typed wagmi and viem hooks with TanStack Query.
- **Tech Tags:** `React`, `TypeScript`, `wagmi & viem`, `web3.js`, `TanStack Query`

---

## 7. Additional Projects (from CV)

- **Tamam** — *Field Inspection Platform (Own Product)*: Multi-branch kitchen inspections using digital checklists and photos. Own idea; worked on both frontend and backend.
- **Campaign Estimator** — *Marketing Budget Estimator (XISLABS)*: Built with Express, TypeScript, MongoDB, and React; worked across both layers including cloning, export, and UI work.
- **Fast Nexa** — *Workflow Web Application (Intelliscence)*: Built in React and TypeScript featuring structured multi-step forms, real-time state, and reusable UI components.
- **SSL Timesheet** — *Worker Time-Management Application (Intelliscence)*: Contributed frontend features.

---

## 8. Open Source Contributions (`src/data/opensource.json`)

- **Project:** CopilotKit
- **Pull Request:** [#8779](https://github.com/CopilotKit/CopilotKit/pull/8779) — `fix(channels-core): treat ttlMs of 0 as expired in MemoryStore`
- **Status:** Open, under review
- **Summary:** Fixes an expiration edge case in MemoryStore so an entry with a `ttlMs` of 0 counts as expired. Includes tests.

---

## 9. Education & Certifications

- **BS Computer Science** — University of Malakand (2023) | **CGPA:** 3.40 / 4.00
  - **Final Year Project (Solo):** *Blockchain-Based E-Voting System* — Built frontend, backend, and sample smart contracts using Ethereum, Ganache, Hardhat, `web3.js`, and MetaMask focusing on tamper-resistant vote recording, double-vote prevention, and transparent results.
- **NAVTTC CIT Programme (6 months)** — Android and web development, completed during undergraduate degree.

---

## 10. Portfolio Website Implementation Metadata (`README.md`)

- **Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, Zod, Lucide React.
- **Architecture:** Data-driven content in `src/data/*.json` (`profile.json`, `approach.json`, `projects.json`, `experience.json`, `skills.json`, `opensource.json`, `case-studies.json`) validated at build time by Zod schemas (`src/lib/schema.ts` & `src/lib/content.ts`).
- **Routes:** `/` (home), `/projects/ronaq-store`, `/projects/dir-food`, `/projects/doneotc`, `/projects/xpos-erp`, `/projects/karaoke-pos`, `/projects/earful`, `/projects/ferrum-network`, `/sitemap.xml`, `/robots.txt`, dynamic Open Graph image (`src/app/opengraph-image.tsx`).
- **Features:** Light/dark theme toggle with system preference detection, keyboard skip link, reduced-motion support, and JSON-LD structured data (`src/app/layout.tsx`).
