import type { ArtworkVariant } from '@/components/ProjectArtwork';
import type { TechKey } from '@/components/icons/TechIcon';

/**
 * Single source of truth for marketing copy.
 *
 * Pages, cards and the JSON-LD structured data all read from here, so the
 * price quoted on the homepage can never drift from the price on /services
 * or from what Google indexes in the Service schema.
 */

export const SITE = {
    name: 'PandaPath',
    url: 'https://pandapath.in',
    email: 'contactpanda@pandapath.in',
    phone: '+917411147986',
    whatsapp: 'https://wa.me/917411147986',
    city: 'Bangalore',
    region: 'Karnataka',
    country: 'IN',
    tagline: 'AI products for startups, shipped in weeks.',
} as const;

/* ── Services ───────────────────────────────────────────────────── */

/**
 * Per-region starting price across major global currencies. `IN` is also the
 * static fallback rendered in the HTML before any edge/client geo swap
 * happens — see components/Price.tsx and components/GeoPricing.tsx.
 */
export interface RegionalPrice {
    IN: string;
    US: string;
    GB: string;
    EU: string;
    CA: string;
    AU: string;
    SG: string;
    AE: string;
    JP: string;
    CH: string;
    default: string;
}

/**
 * Homepage hero stat tile only — not tied to a specific service, so it
 * lives here as its own compact-format constant rather than on `Service`.
 */
export const heroPriceCompact: RegionalPrice = {
    IN: '₹20k',
    US: '$2.4k',
    GB: '£1.9k',
    EU: '€2.2k',
    CA: 'CA$3.3k',
    AU: 'A$3.6k',
    SG: 'S$3.2k',
    AE: 'AED 8.8k',
    JP: '¥360k',
    CH: 'CHF 2.15k',
    default: '$2.4k',
};

export type ServiceCategory = 'Web & Product' | 'AI Applications' | 'Pipelines & Automation' | 'Advisory';

export interface Service {
    slug: string;
    icon: 'layout' | 'layers' | 'rocket' | 'chat' | 'brain' | 'workflow' | 'compass';
    category: ServiceCategory;
    title: string;
    /** Short keyword-bearing phrase used as the card subtitle and in schema. */
    summary: string;
    priceFrom: RegionalPrice;
    timeline: string;
    effort: string;
    effortBreakdown: { phase: string; share: string }[];
    description: string;
    features: string[];
    technologies: string[];
    stack: TechKey[];
    accent: 'emerald' | 'purple' | 'blue' | 'amber' | 'cyan';
    /**
     * Non-Indian visitors see these instead, via RegionCopy — "WhatsApp"
     * and "Hindi and English" are strong hooks in India, less relevant
     * outside it.
     */
    foreignTitle?: string;
    foreignSummary?: string;
    foreignDescription?: string;
    foreignFeatures?: string[];
}

export const services: Service[] = [
    {
        slug: 'website-web-design',
        icon: 'layout',
        category: 'Web & Product',
        title: 'Website & Web Design',
        summary: 'Custom UI/UX, interactive hero visuals, dark/light themes, and SEO-ready builds',
        priceFrom: {
            IN: '₹20,000',
            US: '$2,400',
            GB: '£1,900',
            EU: '€2,200',
            CA: 'CA$3,300',
            AU: 'A$3,650',
            SG: 'S$3,200',
            AE: 'AED 8,800',
            JP: '¥360,000',
            CH: 'CHF 2,150',
            default: '$2,400',
        },
        timeline: '1–2 weeks',
        effort: '~35–60 eng hrs',
        effortBreakdown: [
            { phase: 'UI / Design System', share: '35%' },
            { phase: 'Frontend & Motion', share: '45%' },
            { phase: 'SEO & QA', share: '20%' },
        ],
        description:
            'High-craft marketing websites, product showcases, and responsive design systems engineered from scratch — with crisp Light and Dark modes, interactive WebGL/SVG visuals, technical SEO, and fast page loads across desktop and 4K screens.',
        features: [
            'Custom typography, spacing, and dual Light/Dark themes',
            'Interactive SVGs, Three.js / motion, and product mockups',
            'Technical SEO, JSON-LD schema, sitemap, and llms.txt',
            'Sub-second static Next.js export and Core Web Vitals tuning',
            'Geo-aware currency & region adaptation built in',
            'Full Git source repository and deployment handoff',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        stack: ['nextjs', 'react', 'typescript', 'tailwind', 'vercel'],
        accent: 'cyan',
    },
    {
        slug: 'full-stack-web-backend',
        icon: 'layers',
        category: 'Web & Product',
        title: 'Frontend to Backend Platforms',
        summary: 'Interactive web dashboards, APIs, auth, databases, and cloud deployment',
        priceFrom: {
            IN: '₹60,000',
            US: '$7,800',
            GB: '£6,100',
            EU: '€7,200',
            CA: 'CA$10,700',
            AU: 'A$11,900',
            SG: 'S$10,400',
            AE: 'AED 28,600',
            JP: '¥1,170,000',
            CH: 'CHF 6,950',
            default: '$7,800',
        },
        timeline: '3–5 weeks',
        effort: '~100–160 eng hrs',
        effortBreakdown: [
            { phase: 'Frontend UI', share: '40%' },
            { phase: 'APIs & Database', share: '40%' },
            { phase: 'Auth & Automated QA', share: '20%' },
        ],
        description:
            'Complete software platforms from responsive frontend interfaces down to database schemas, REST/WebSocket APIs, authentication, background queues, and payment workflows — built as one coherent codebase.',
        features: [
            'React / Next.js customer portals and admin consoles',
            'FastAPI or Node.js REST & WebSocket backend services',
            'PostgreSQL schema design, migrations, and Redis workers',
            'Role-based auth, audit trails, and Stripe / Razorpay billing',
            'End-to-end Playwright and API contract test coverage',
            'Weekly staging preview links and clear effort logs',
        ],
        technologies: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
        stack: ['nextjs', 'typescript', 'fastapi', 'postgres', 'redis', 'docker'],
        accent: 'blue',
    },
    {
        slug: 'full-ai-product-build',
        icon: 'rocket',
        category: 'AI Applications',
        title: 'Full-Stack AI & Mobile Apps',
        summary: 'End-to-end web or mobile application with production AI baked in',
        priceFrom: {
            IN: '₹80,000',
            US: '$11,500',
            GB: '£9,000',
            EU: '€10,600',
            CA: 'CA$15,750',
            AU: 'A$17,500',
            SG: 'S$15,300',
            AE: 'AED 42,200',
            JP: '¥1,725,000',
            CH: 'CHF 10,200',
            default: '$11,500',
        },
        timeline: '4–6 weeks',
        effort: '~140–220 eng hrs',
        effortBreakdown: [
            { phase: 'App UI & Flows', share: '35%' },
            { phase: 'AI & Backend Core', share: '45%' },
            { phase: 'CI/CD & Stabilization', share: '20%' },
        ],
        description:
            'The whole build: product UX, mobile or web frontend, backend APIs, structured AI capabilities (assistants, search, analysis, extraction), CI/CD, and cloud rollout — finishing with your live product and full source ownership.',
        features: [
            'Web app or cross-platform Android & iOS mobile app',
            'Production AI workflows — chat, retrieval, analysis, automation',
            'Containerized cloud deployment with monitoring & error tracking',
            'Direct line to the senior engineer building it',
            'Weekly effort updates and checkpointed milestone demos',
            '30 days of post-launch stabilization included',
        ],
        technologies: ['Next.js', 'React Native / Flutter', 'Python', 'AI APIs', 'Cloud'],
        stack: ['nextjs', 'flutter', 'python', 'anthropic', 'gcp'],
        accent: 'purple',
    },
    {
        slug: 'whatsapp-ai-bot',
        icon: 'chat',
        category: 'AI Applications',
        title: 'WhatsApp AI Bot',
        summary: 'Automated WhatsApp support, lead qualification, and follow-up flows',
        priceFrom: {
            IN: '₹25,000',
            US: '$2,800',
            GB: '£2,200',
            EU: '€2,600',
            CA: 'CA$3,850',
            AU: 'A$4,250',
            SG: 'S$3,700',
            AE: 'AED 10,300',
            JP: '¥420,000',
            CH: 'CHF 2,500',
            default: '$2,800',
        },
        timeline: '2 weeks',
        effort: '~40–65 eng hrs',
        effortBreakdown: [
            { phase: 'Conversation Design', share: '25%' },
            { phase: 'Bot & CRM Webhooks', share: '55%' },
            { phase: 'Testing & Rollout', share: '20%' },
        ],
        description:
            'A WhatsApp assistant that answers customer questions, captures leads and books appointments around the clock — in Hindi and English, on the number your customers already message.',
        features: [
            'Natural conversation in Hindi and English',
            'Trained on your catalogue, pricing and FAQs',
            'Leads pushed straight to your CRM or database',
            'Automatic follow-ups on unanswered enquiries',
            'Dashboard showing what customers actually ask',
        ],
        technologies: ['WhatsApp Business API', 'LLMs', 'Node.js', 'Webhooks'],
        stack: ['whatsapp', 'node', 'anthropic', 'gemini'],
        accent: 'emerald',
        foreignTitle: 'AI Chat Automation',
        foreignSummary: 'Automated chat support, lead qualification, and routing',
        foreignDescription:
            'An AI assistant that answers customer questions, captures leads and books appointments around the clock — on your website chat, SMS or messaging channels.',
        foreignFeatures: [
            'Natural, human-like conversation',
            'Trained on your catalogue, pricing and FAQs',
            'Leads pushed straight to your CRM or database',
            'Automatic follow-ups on unanswered enquiries',
            'Dashboard showing what customers actually ask',
        ],
    },
    {
        slug: 'rag-knowledge-system',
        icon: 'brain',
        category: 'AI Applications',
        title: 'RAG Knowledge System',
        summary: 'Turn internal PDFs, SOPs, and specs into a cited Q&A workspace',
        priceFrom: {
            IN: '₹40,000',
            US: '$5,200',
            GB: '£4,100',
            EU: '€4,800',
            CA: 'CA$7,100',
            AU: 'A$7,900',
            SG: 'S$6,900',
            AE: 'AED 19,100',
            JP: '¥780,000',
            CH: 'CHF 4,600',
            default: '$5,200',
        },
        timeline: '3 weeks',
        effort: '~65–100 eng hrs',
        effortBreakdown: [
            { phase: 'Chunking & Ingestion', share: '35%' },
            { phase: 'Hybrid Search & Citations', share: '45%' },
            { phase: 'RBAC & Evaluation', share: '20%' },
        ],
        description:
            'Point it at your PDFs, SOPs, Notion pages, OpenAPI specs, and contracts so teams ask questions in plain English. Every response binds inline citations to source excerpts — no guesswork.',
        features: [
            'Ingests PDFs, Notion, Google Docs, and internal wikis',
            'Hybrid dense vector + BM25 search with inline citations',
            'Private deployment — your data never trains public models',
            'Ships as a web console, Slack bot, or WhatsApp assistant',
            'Department-scoped RBAC namespaces for access control',
        ],
        technologies: ['Hybrid RAG', 'Qdrant / pgvector', 'Python', 'Claude / Gemini'],
        stack: ['python', 'langchain', 'anthropic', 'postgres'],
        accent: 'purple',
    },
    {
        slug: 'ai-devops-pipelines',
        icon: 'workflow',
        category: 'Pipelines & Automation',
        title: 'CI/CD, Monitoring & AI Pipelines',
        summary: 'Automated build/test pipelines, Grafana observability, and multi-stage AI batch workflows',
        priceFrom: {
            IN: '₹50,000',
            US: '$6,400',
            GB: '£5,000',
            EU: '€5,900',
            CA: 'CA$8,750',
            AU: 'A$9,750',
            SG: 'S$8,500',
            AE: 'AED 23,500',
            JP: '¥960,000',
            CH: 'CHF 5,700',
            default: '$6,400',
        },
        timeline: '2–4 weeks',
        effort: '~70–120 eng hrs',
        effortBreakdown: [
            { phase: 'Pipeline & Runners', share: '40%' },
            { phase: 'Metrics, Alerts & Audits', share: '40%' },
            { phase: 'Runbooks & Failover', share: '20%' },
        ],
        description:
            'Internal engineering pipelines built to eliminate manual work: Jenkins / GitHub Actions CI/CD with Playwright & Pytest verification gates, Prometheus & Grafana SLO dashboards, or resumable AI extraction, cross-verification, and media generation pipelines.',
        features: [
            'Jenkins / GitHub Actions Docker builds with Trivy security gates',
            'Headless Playwright UI & backend contract auto-test suites',
            'Prometheus exporters, Grafana SLO dashboards & alert webhooks',
            'Resumable AI batch extraction & multi-model blind-audit flows',
            'Automated FFmpeg / GPU media rendering & tracking pipelines',
            'Zero-downtime canary rollouts and one-click digest rollback',
        ],
        technologies: ['Docker', 'Jenkins / GHA', 'Prometheus / Grafana', 'Playwright', 'Python'],
        stack: ['docker', 'python', 'fastapi', 'github', 'cloudflare', 'postgres'],
        accent: 'blue',
    },
    {
        slug: 'ai-business-audit',
        icon: 'compass',
        category: 'Advisory',
        title: 'AI & Architecture Audit',
        summary: 'Find out where AI, automation, or engineering upgrades actually pay off',
        priceFrom: {
            IN: '₹6,000',
            US: '$350',
            GB: '£280',
            EU: '€320',
            CA: 'CA$480',
            AU: 'A$540',
            SG: 'S$470',
            AE: 'AED 1,280',
            JP: '¥52,500',
            CH: 'CHF 310',
            default: '$350',
        },
        timeline: '48h report',
        effort: '2h live session + roadmap',
        effortBreakdown: [
            { phase: 'Workflow Deep Dive', share: '40%' },
            { phase: 'Effort & Cost Model', share: '35%' },
            { phase: 'Written Blueprint', share: '25%' },
        ],
        description:
            'A focused two-hour working session with a senior engineer to review your product, workflows, or codebase — leaving you with clear effort estimates, priorities, and an honest read on what to skip.',
        features: [
            'Two-hour deep dive with the senior engineer who ships the work',
            'Written report on your top 3 high-ROI builds or fixes',
            'Honest cost, engineering effort, and timeline for each item',
            'Recommended stack and build order (no agency lock-in)',
            'Fee credited in full against your first build with us',
        ],
        technologies: ['Architecture Review', 'Effort Sizing', 'AI ROI'],
        stack: ['python', 'anthropic', 'gemini', 'docker'],
        accent: 'amber',
    },
];

export const effortCadence = [
    {
        title: 'Scoped hours & phase split upfront',
        detail:
            'Every quote shows estimated engineering hours across Design, Core Build, and QA/Release so you know exactly where effort goes before sprint 1.',
    },
    {
        title: 'Weekly working builds & effort updates',
        detail:
            'Every Friday you get a live staging URL plus a concise engineering update covering shipped features, actual vs. planned effort, and next week’s checklist.',
    },
    {
        title: 'Locked quote — changes scoped cleanly',
        detail:
            'Fixed-price delivery does not creep on bugs or surprises. Only explicit new scope added mid-build gets a standalone, transparent effort estimate.',
    },
];

/* ── Process ────────────────────────────────────────────────────── */

export const processSteps = [
    {
        number: '01',
        icon: 'search' as const,
        title: 'Scope',
        duration: 'Day 1',
        description: 'One call to understand the problem. You leave with a fixed quote and a delivery date — not a proposal deck.',
    },
    {
        number: '02',
        icon: 'pen' as const,
        title: 'Design',
        duration: 'Days 2–4',
        description: 'Flows and screens agreed before a line of code. Cheap to change now, expensive to change later.',
    },
    {
        number: '03',
        icon: 'code' as const,
        title: 'Build',
        duration: 'Weeks 1–3',
        description: 'You get a working link within days and it updates continuously. Feedback goes straight to the developer.',
    },
    {
        number: '04',
        icon: 'rocket' as const,
        title: 'Ship',
        duration: 'Launch week',
        description: 'Deployed to your own cloud with monitoring, backups and a rollback path. Source code handed over.',
    },
    {
        number: '05',
        icon: 'trend' as const,
        title: 'Support',
        duration: '30 days+',
        description: 'A month of fixes and tuning included. Stay on a retainer or take it in-house — your call.',
    },
];

/* ── Case studies ───────────────────────────────────────────────── */

export interface CaseStudy {
    slug: string;
    title: string;
    /** Always 'Sample build': these are not client projects. */
    descriptor: string;
    description: string;
    technologies: string[];
    category: string;
    artwork: ArtworkVariant;
}

export const caseStudies: CaseStudy[] = [
    {
        slug: 'whatsapp-sales-assistant',
        title: 'WhatsApp Sales Assistant',
        descriptor: 'Sample build',
        description:
            'A bilingual WhatsApp assistant handling catalogue questions, sizing and order status, escalating the complex cases to a human with context attached.',
        technologies: ['WhatsApp API', 'Node.js', 'Claude', 'PostgreSQL'],
        category: 'AI',
        artwork: 'conversation',
    },
    {
        slug: 'internal-knowledge-assistant',
        title: 'Internal Knowledge Assistant',
        descriptor: 'Sample build',
        description:
            'Retrieval-augmented search across support documentation, where every answer cites the paragraph it came from.',
        technologies: ['Python', 'Vector DB', 'RAG', 'Slack API'],
        category: 'AI',
        artwork: 'knowledge',
    },
    {
        slug: 'operations-analytics-platform',
        title: 'Operations Analytics Platform',
        descriptor: 'Sample build',
        description:
            'Live operational dashboard in place of manual spreadsheet reconciliation, with anomaly alerts on routes and depots.',
        technologies: ['Next.js', 'Python', 'PostgreSQL', 'Redis'],
        category: 'Web',
        artwork: 'analytics',
    },
    {
        slug: 'multi-vendor-marketplace',
        title: 'Multi-Vendor Marketplace',
        descriptor: 'Sample build',
        description:
            'Marketplace with vendor onboarding, faceted search, split payments and inventory sync across sellers.',
        technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Stripe'],
        category: 'Web',
        artwork: 'commerce',
    },
    {
        slug: 'payments-mobile-app',
        title: 'Payments Mobile App',
        descriptor: 'Sample build',
        description:
            'Cross-platform money transfer app with biometric login, real-time transaction status and an auditable ledger.',
        technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Stripe'],
        category: 'Mobile',
        artwork: 'fintech',
    },
    {
        slug: 'clinic-management-system',
        title: 'Clinic Management System',
        descriptor: 'Sample build',
        description:
            'Patient records, appointment scheduling and video consultations in one system, with role-based access across clinics.',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'WebRTC'],
        category: 'Web',
        artwork: 'health',
    },
    {
        slug: 'cloud-migration',
        title: 'Cloud Migration & Cost Reduction',
        descriptor: 'Sample build',
        description:
            'Containerising a legacy on-premise stack and moving it to managed cloud, planned to avoid downtime.',
        technologies: ['Docker', 'Kubernetes', 'Terraform', 'GCP'],
        category: 'Cloud',
        artwork: 'cloud',
    },
    {
        slug: 'iot-monitoring-dashboard',
        title: 'IoT Monitoring Dashboard',
        descriptor: 'Sample build',
        description:
            'Real-time sensor telemetry from factory equipment with threshold alerting and predictive maintenance flags.',
        technologies: ['React', 'Python', 'MQTT', 'Time-series DB'],
        category: 'AI',
        artwork: 'iot',
    },
];

/* ── FAQ (also emitted as FAQPage structured data) ──────────────── */

export const faqs = [
    {
        question: 'How much does a build cost and what currencies do you support?',
        answer:
            'Every build is quoted upfront as a fixed price with currency localized automatically by region (INR, USD, GBP, EUR, CAD, AUD, SGD, AED, JPY, CHF). Websites start from ₹20,000 ($2,400), WhatsApp/chat bots from ₹25,000 ($2,800), RAG systems from ₹40,000 ($5,200), CI/CD & AI pipelines from ₹50,000 ($6,400), and full-stack web or AI platforms from ₹60,000–₹80,000 ($7,800–$11,500).',
    },
    {
        question: 'How long does an AI project take to build?',
        answer:
            'Most builds ship in two to four weeks. A WhatsApp bot typically takes two weeks, a RAG knowledge system three weeks, and a complete AI product four to six weeks. You get a working link to try within the first few days rather than waiting until the end.',
    },
    {
        question: 'What is a RAG system and does my business need one?',
        answer:
            'RAG — retrieval-augmented generation — lets an AI answer questions using your own documents instead of general internet knowledge, and cite where each answer came from. It is worth it if your team repeatedly hunts through PDFs, SOPs, policies or support history to answer the same questions. If your knowledge already fits on one page, you do not need one, and we will say so.',
    },
    {
        question: 'Do you work with startups outside Bangalore?',
        answer:
            'Yes. We are based in Bangalore and can work with founders anywhere in India or abroad. Everything runs over calls and WhatsApp, so location is not a constraint.',
    },
    {
        question: 'Who owns the code and the data?',
        answer:
            'You do. Source code is handed over at launch, deployments run in your own cloud accounts, and your data is never used to train a public model. There is no vendor lock-in — you can take the project in-house or to another team at any point.',
    },
    {
        question: 'What if I am not sure which system or service my business needs?',
        answer:
            'Start with the AI & Architecture Audit (₹6,000 / $350 / £280 / €320). It is a two-hour session that maps your operations and produces a written report on your highest-ROI builds with estimated effort and fixed cost. The fee is credited against your first project if you go ahead.',
    },
    {
        question: 'Can you integrate AI into an existing product?',
        answer:
            'Yes. We can add AI features — search, chat, summarisation, recommendations or document processing — to a product you already have. We work against your current stack rather than asking you to rewrite it.',
    },
    {
        question: 'Should I build my own app myself, or hire someone to build it?',
        answer:
            'Depends what it is for. A no-code tool is genuinely fine for a personal project or a first test of an idea. It stops being fine once real customers depend on it, it needs to talk to your other business systems, or you hit the point where every new feature means fighting the platform instead of building on it. That is usually when a fixed-price build ends up cheaper than the hours lost debugging someone else\'s no-code builder.',
    },
    {
        question: 'What makes PandaPath different from a typical software agency?',
        answer:
            'No account manager between you and the code. The person who scopes your project on the first call is the same senior engineer who builds and deploys it, and the price is fixed before any work starts — not an estimate that grows once you are committed. Most agencies quote ₹5L+ and three to six months; we start from ₹25,000 and two weeks.',
    },
    {
        question: 'How can AI actually automate my business?',
        answer:
            'Three ways, in practice: a WhatsApp assistant that handles the customer questions your team answers all day, a RAG system that lets your team search your own documents in plain English instead of hunting through PDFs, or AI features built into a product you already have. If you are not sure which one applies, the AI Business Audit is built for exactly that — a two-hour session that tells you honestly which of these is worth doing for your business, and which are not.',
    },
    {
        question: 'Can I get a technical co-founder instead of hiring an agency?',
        answer:
            'For a small number of startups, yes — as an equity partnership rather than a paid project, where we own the technical side full-time instead of billing for a fixed scope. It is a different relationship from hiring us for a build, and not something we do often. Details are on the Technical Co-Founder page — worth reading before reaching out, since it is deliberately not for every founder.',
    },
];
