import { services, caseStudies, processSteps, effortCadence, type Service } from './content';
import { SERVICE_DETAIL_PATH } from './service-links';

/**
 * Detail pages for the services people actually search for.
 *
 * Rules for this file (they are what keep the pages honest, and honest pages
 * are what survive spam updates):
 *  - Every price, timeline, effort figure and feature list comes from
 *    lib/content.ts via `svc()` so a page can never disagree with /services,
 *    the FAQ or the structured data.
 *  - Nothing here names a client, invents a result or quotes a statistic.
 *    "Proof" blocks only point at builds already shown on /case-studies and at
 *    products already on /products, at the stage the site already gives them.
 *  - The two third-party facts (Meta's per-message billing and the
 *    general-purpose-chatbot rule) are listed under `sources` on the page so a
 *    reader can check them.
 *  - Written for the single page they sit on. No city names are swapped in.
 */

export const SERVICE_PAGES_REVIEWED = '2026-12-13';
export const SERVICE_PAGES_REVIEWED_LABEL = '13 December 2026';

const svc = (slug: string): Service => {
    const found = services.find((s) => s.slug === slug);
    if (!found) throw new Error(`service-pages: unknown service slug "${slug}"`);
    return found;
};

const study = (slug: string) => {
    const found = caseStudies.find((c) => c.slug === slug);
    if (!found) throw new Error(`service-pages: unknown case study slug "${slug}"`);
    return found;
};

/** "₹25,000 ($2,800)", the same shape the homepage FAQ already uses. */
const priceText = (slug: string) => {
    const s = svc(slug);
    return `${s.priceFrom.IN} (${s.priceFrom.US})`;
};

/* ── Types ──────────────────────────────────────────────────────── */

export interface ServicePageFaq {
    question: string;
    answer: string;
}

export interface ProofItem {
    label: string;
    title: string;
    text: string;
    href: string;
    hrefLabel: string;
    tags?: string[];
}

export type ServicePageSection =
    | { type: 'prose'; id: string; heading: string; paragraphs: string[]; bullets?: string[] }
    | { type: 'fit'; id: string; heading: string; goodFor: string[]; notFor: string[] }
    | {
          type: 'steps';
          id: string;
          heading: string;
          intro?: string;
          steps: { title: string; duration: string; text: string }[];
      }
    | {
          type: 'table';
          id: string;
          heading: string;
          intro?: string;
          head: string[];
          /** A cell that is { price } renders a live <Price> for that service. */
          rows: (string | { price: string })[][];
      }
    | {
          type: 'cost';
          id: string;
          heading: string;
          paragraphs: string[];
          includes: string[];
          excludes?: string[];
      }
    | { type: 'proof'; id: string; heading: string; intro?: string; items: ProofItem[] };

export interface ServicePage {
    slug: string;
    /** The entry in lib/content.ts that supplies price, timeline and effort,
     *  and that the /services catalogue card links to. */
    serviceSlug: string;
    /** Whose "starting at" price the Service schema uses, when the page spans
     *  several services. Defaults to `serviceSlug`. */
    schemaPriceSlug?: string;
    /** Overrides the quick-facts strip for pages that span several services. */
    heroFacts?: { label: string; value: string | { price: string } }[];
    eyebrow: string;
    h1: string;
    /** Without the brand, the root layout's template appends " · PandaPath". */
    metaTitle: string;
    metaDescription: string;
    /** Answer-first definition shown under the H1 and reused as the schema description. */
    answer: string;
    serviceType: string;
    /** One line for the "related services" cards on the other detail pages. */
    blurb: string;
    sections: ServicePageSection[];
    faqs: ServicePageFaq[];
    faqHeading: string;
    sources?: { label: string; href: string }[];
    related: string[];
}

/* ── 1. WhatsApp AI chatbot ─────────────────────────────────────── */

const wa = svc('whatsapp-ai-bot');
const rag = svc('rag-knowledge-system');
const pipelines = svc('ai-devops-pipelines');
const product = svc('full-ai-product-build');
const audit = svc('ai-business-audit');

const whatsapp: ServicePage = {
    slug: 'whatsapp-ai-chatbot',
    serviceSlug: wa.slug,
    eyebrow: 'WhatsApp AI chatbot development',
    h1: 'WhatsApp AI chatbot development for Indian businesses',
    metaTitle: 'WhatsApp AI Chatbot Development in India',
    metaDescription: `WhatsApp AI chatbot development from ${wa.priceFrom.IN}. Answers customers in Hindi and English, captures leads, hands over to a human. Live in 2 weeks, fixed price.`,
    serviceType: 'WhatsApp AI chatbot development',
    blurb: 'An assistant on your WhatsApp number that answers, captures leads and hands over to a person.',
    answer: `A WhatsApp AI chatbot is an assistant that replies on your business's WhatsApp number. It answers customer questions in natural language, captures leads, books appointments and passes the conversation to a person when it should. PandaPath builds them in Bangalore at a fixed price from ${wa.priceFrom.IN}, live in about two weeks, in Hindi and English.`,
    sections: [
        {
            type: 'prose',
            id: 'what-it-does',
            heading: 'What the assistant does',
            paragraphs: [
                'Customers message your WhatsApp number the way they already do. The assistant replies within seconds, at any hour, using your own catalogue, pricing and FAQs as its source of answers rather than general internet knowledge.',
                'Behind the chat window it does the admin your team would otherwise do by hand.',
            ],
            bullets: [
                'Answers questions about products, prices, timings and policies, in Hindi and English.',
                'Captures the customer’s details and pushes the lead straight to your CRM or database.',
                'Follows up automatically on enquiries nobody answered.',
                'Hands complex cases to a person with the conversation attached, so the customer does not repeat themselves.',
                'Shows a dashboard of what customers actually ask, so you can see which answers are missing from your own FAQs.',
            ],
        },
        {
            type: 'fit',
            id: 'fit',
            heading: 'Is a WhatsApp assistant right for you?',
            goodFor: [
                'Your team answers the same customer questions all day.',
                'Enquiries arrive in the evening or on Sundays and go cold before anyone replies.',
                'You want every enquiry recorded in a CRM or database instead of scattered across personal phones.',
                'You sell from a catalogue of products, services or packages that customers ask about repeatedly.',
            ],
            notFor: [
                'You get only a handful of enquiries a week. The free WhatsApp Business app’s greeting, away message and quick replies may be enough, and we will tell you so on the first call.',
                'You want an assistant that chats about anything. Meta’s WhatsApp Business terms bar general-purpose AI assistants from 15 January 2026, so we build assistants that serve one business, for support, sales and updates.',
                'Your customers are not on WhatsApp. We build the same assistant for website chat or SMS instead (see AI automation).',
            ],
        },
        {
            type: 'steps',
            id: 'how-it-works',
            heading: 'How a WhatsApp chatbot project runs',
            intro:
                'A WhatsApp assistant takes about two weeks and roughly 40 to 65 engineering hours: about a quarter on conversation design, over half on the assistant and the CRM webhooks, and a fifth on testing and rollout.',
            steps: [
                {
                    title: 'Scope call',
                    duration: 'Day 1',
                    text: 'One call to understand what customers ask and where leads should go. You leave with a fixed quote and a delivery date, not a proposal deck.',
                },
                {
                    title: 'Conversation design',
                    duration: 'Days 2–4',
                    text: 'We write out the flows and sample conversations in Hindi and English and agree them with you before building. Changes are cheap now and expensive later.',
                },
                {
                    title: 'Build and integrate',
                    duration: 'Weeks 1–2',
                    text: 'The assistant, your catalogue and FAQs, and the webhooks that send leads to your CRM or database. You get a working link to try within days, and it updates continuously.',
                },
                {
                    title: 'Test and go live',
                    duration: 'Launch week',
                    text: 'Test conversations, rollout on your number and monitoring, deployed to your own cloud accounts, with the source code handed over.',
                },
                {
                    title: 'Support',
                    duration: '30 days+',
                    text: 'A month of fixes and tuning is included. After that you can stay on a retainer or take it in-house.',
                },
            ],
        },
        {
            type: 'cost',
            id: 'cost',
            heading: 'What a WhatsApp chatbot costs',
            paragraphs: [
                `The assistant starts at ${wa.priceFrom.IN} as a fixed price, agreed before work starts. If the scope genuinely changes, we re-quote in the open, never on the invoice.`,
                'Two costs sit outside that price because other companies bill them to you.',
            ],
            includes: [
                'Conversation design in Hindi and English',
                'The assistant, trained on your catalogue, pricing and FAQs',
                'Lead capture into your CRM or database',
                'Automatic follow-ups on unanswered enquiries',
                'Testing, rollout and monitoring',
                'Full source code, deployed in your own cloud accounts',
                '30 days of fixes and tuning after launch',
            ],
            excludes: [
                'WhatsApp message fees. Meta charges businesses per message delivered, at rates that depend on the country and the type of message. Any fee from the WhatsApp provider you connect through is separate again.',
                'Cloud hosting, which runs in your own accounts.',
            ],
        },
        {
            type: 'proof',
            id: 'example',
            heading: 'An example of what we build',
            items: [
                {
                    label: 'Example build',
                    title: study('whatsapp-sales-assistant').title,
                    text: study('whatsapp-sales-assistant').description,
                    href: '/case-studies',
                    hrefLabel: 'See it on the case studies page',
                    tags: study('whatsapp-sales-assistant').technologies,
                },
            ],
        },
    ],
    faqHeading: 'WhatsApp chatbot questions, answered',
    faqs: [
        {
            question: 'How much does a WhatsApp AI chatbot cost in India?',
            answer: `PandaPath's WhatsApp AI bot starts from ${priceText(wa.slug)} as a fixed price agreed before work starts, and goes live in about two weeks. WhatsApp's own per-message fees are billed to you by Meta, at rates set by country and message type, and are not part of our price. Larger scopes, such as more integrations, are quoted after a free 20-minute scoping call.`,
        },
        {
            question: 'How long does it take to build a WhatsApp chatbot?',
            answer: 'About two weeks from the scoping call to going live. You get a working link to try within the first few days, so you can test real conversations before launch.',
        },
        {
            question: 'Does the chatbot reply in Hindi as well as English?',
            answer: 'Yes. The assistant holds natural conversations in Hindi and English, using your own catalogue, pricing and FAQs as its source of answers.',
        },
        {
            question: 'Do I need the WhatsApp Business API?',
            answer: 'Yes, for an assistant that replies automatically on your business number. The free WhatsApp Business app only offers simple tools such as a greeting, an away message and quick replies. An AI assistant connects through the WhatsApp Business Platform (the API), usually via a provider, and Meta bills the message fees to you.',
        },
        {
            question: 'Can the assistant hand a conversation to a person?',
            answer: 'Yes. Complex or sensitive conversations are passed to a member of your team with the conversation attached, so the customer does not have to repeat themselves.',
        },
        {
            question: 'Can I put a ChatGPT-style assistant on WhatsApp?',
            answer: 'Not a general-purpose one. Meta’s WhatsApp Business terms bar general-purpose AI assistants, the kind that answer anything, from the Business API from 15 January 2026. Assistants that serve a single business for support, sales or updates are still allowed. PandaPath builds that second kind, and you should check Meta’s current terms before launch.',
        },
        {
            question: 'Who owns the code and the chat data?',
            answer: 'You do. Source code is handed over at launch, the assistant runs in your own cloud accounts, and your data is never used to train a public model.',
        },
    ],
    sources: [
        { label: 'Meta: pricing on the WhatsApp Business Platform', href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing' },
        { label: 'TechCrunch, 18 October 2025: WhatsApp changes its terms to bar general-purpose chatbots', href: 'https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/' },
    ],
    related: ['rag-chatbot-development', 'ai-automation', 'ai-business-audit'],
};

/* ── 2. RAG chatbot ─────────────────────────────────────────────── */

const ragPage: ServicePage = {
    slug: 'rag-chatbot-development',
    serviceSlug: rag.slug,
    eyebrow: 'RAG chatbot development',
    h1: 'RAG chatbot development: ask questions of your own documents',
    metaTitle: 'RAG Chatbot Development for Your Documents',
    metaDescription: `Private RAG chatbot over your PDFs, SOPs and Notion pages, with cited answers. From ${rag.priceFrom.IN}, fixed price, live in 3 weeks. Built by a Bangalore AI studio.`,
    serviceType: 'RAG chatbot and knowledge assistant development',
    blurb: 'A private assistant that answers from your own documents and cites its source.',
    answer: `A RAG chatbot (retrieval-augmented generation) answers questions from your own documents, such as PDFs, SOPs, Notion pages and contracts, and shows which passage each answer came from. PandaPath builds private RAG knowledge assistants in Bangalore at a fixed price from ${rag.priceFrom.IN}, in about three weeks.`,
    sections: [
        {
            type: 'prose',
            id: 'how-rag-works',
            heading: 'How a RAG chatbot works',
            paragraphs: [
                'A language model on its own answers from its general training data, and it can sound confident while being wrong about your business. RAG changes the order of work. When someone asks a question, the system first searches your documents for the most relevant passages, then hands those passages to the model, which writes the answer from them.',
                'Our systems combine two kinds of search: dense vector search, which finds passages by meaning, and BM25, which finds exact terms such as a part number or a clause name. Each answer carries inline citations, so the person asking can open the source excerpt and check it.',
                'RAG does not retrain the model on your files. Your documents stay in your own deployment, and nothing is used to train a public model.',
            ],
        },
        {
            type: 'prose',
            id: 'what-you-get',
            heading: 'What you get',
            paragraphs: ['A private assistant your team can ask in plain English, built on your own material.'],
            bullets: rag.features,
        },
        {
            type: 'fit',
            id: 'fit',
            heading: 'Do you need a RAG chatbot?',
            goodFor: [
                'Your team repeatedly hunts through PDFs, SOPs, policies or support history to answer the same questions.',
                'Different departments should see different documents.',
                'Answers must be checkable, so each one needs a source.',
            ],
            notFor: [
                'Your knowledge already fits on one page. A shared document or a short FAQ is cheaper, and we will say so.',
                'You expect zero wrong answers. Grounding in your documents and showing citations makes mistakes far easier to catch, but important answers still deserve a human check.',
                'You need an assistant that takes actions in other systems rather than answering from documents. See AI automation.',
            ],
        },
        {
            type: 'steps',
            id: 'how-it-works',
            heading: 'How a RAG project runs',
            intro:
                'A RAG knowledge system takes about three weeks and roughly 65 to 100 engineering hours: 35% on ingestion, 45% on hybrid search and citations, and 20% on access control and evaluation. The usual stack is Python, Qdrant or pgvector for the index, and Claude or Gemini as the language model.',
            steps: [
                {
                    title: 'Scope call',
                    duration: 'Day 1',
                    text: 'Which documents, who asks, and where they should ask (a web console, Slack or WhatsApp). You leave with a fixed quote and a delivery date.',
                },
                {
                    title: 'Ingestion and chunking',
                    duration: 'Week 1',
                    text: 'Your PDFs, Notion pages, Google Docs and wikis are cleaned, split into passages and indexed.',
                },
                {
                    title: 'Hybrid search and citations',
                    duration: 'Week 2',
                    text: 'Vector search and BM25 are combined and tuned so the right passages surface, and every answer is tied to its source excerpt.',
                },
                {
                    title: 'Access control and evaluation',
                    duration: 'Week 3',
                    text: 'Department-scoped namespaces so each team searches only what it should, and the answers are evaluated before launch.',
                },
                {
                    title: 'Ship and support',
                    duration: '30 days+',
                    text: 'Deployed to your own cloud with source code handed over, plus a month of fixes and tuning.',
                },
            ],
        },
        {
            type: 'cost',
            id: 'cost',
            heading: 'What a RAG chatbot costs',
            paragraphs: [
                `A RAG knowledge system starts at ${rag.priceFrom.IN} as a fixed price, agreed before work starts. Running costs, meaning cloud hosting and use of the language model, depend on how much your team asks. Ask us for an estimate on the scoping call.`,
            ],
            includes: [
                'Ingestion of your documents (PDFs, Notion, Google Docs, internal wikis)',
                'Hybrid vector and BM25 search with inline citations',
                'Private deployment in your own cloud accounts',
                'Department-scoped access control',
                'A web console, Slack bot or WhatsApp assistant',
                'Full source code, plus 30 days of fixes and tuning',
            ],
        },
        {
            type: 'proof',
            id: 'examples',
            heading: 'What we have built',
            intro: 'Two examples of the same pattern: answers that always point back to the paragraph they came from.',
            items: [
                {
                    label: 'Example build',
                    title: study('internal-knowledge-assistant').title,
                    text: study('internal-knowledge-assistant').description,
                    href: '/case-studies',
                    hrefLabel: 'See it on the case studies page',
                    tags: study('internal-knowledge-assistant').technologies,
                },
                {
                    label: 'Our own system, in development',
                    title: 'Knowledge Base RAG',
                    text: 'Private internal company search and cited Q&A over SOPs, PDFs, runbooks and architecture specs, powered by Qdrant and pgvector.',
                    href: '/products/enterprise-knowledge-rag',
                    hrefLabel: 'See the product page',
                    tags: ['Qdrant', 'pgvector', 'RAG'],
                },
            ],
        },
    ],
    faqHeading: 'RAG chatbot questions, answered',
    faqs: [
        {
            question: 'What is a RAG chatbot?',
            answer: 'A RAG chatbot uses retrieval-augmented generation: it searches your own documents for the passages that match a question, then has a language model write the answer from those passages and cite them. It lets people ask plain-English questions of PDFs, SOPs, contracts and wikis instead of hunting through them.',
        },
        {
            question: 'How much does a RAG chatbot cost?',
            answer: `PandaPath's RAG knowledge systems start from ${priceText(rag.slug)} as a fixed price agreed before work starts, and take about three weeks. The price is fixed after a free 20-minute scoping call that settles which documents are involved and where your team will ask questions.`,
        },
        {
            question: 'Is RAG the same as fine-tuning a model?',
            answer: 'No. Fine-tuning changes a model by training it on examples. RAG leaves the model unchanged and fetches the relevant passages from your documents at the moment someone asks. That is why answers can cite their source, and why a document you update and re-index changes the answers.',
        },
        {
            question: 'Will it make things up?',
            answer: 'Grounding the model in your own documents and attaching a citation to every answer greatly reduces unsupported answers and makes the rest easy to spot, because the reader can open the source. It does not make mistakes impossible, so we recommend a human check for anything high-stakes.',
        },
        {
            question: 'Which documents can it read?',
            answer: 'PDFs, Notion pages, Google Docs and internal wikis, plus material such as OpenAPI specs and contracts. If your documents live somewhere else, mention it on the scoping call.',
        },
        {
            question: 'Is our data private?',
            answer: 'Yes. The system is deployed privately in your own cloud accounts, and your data is never used to train a public model. Department-scoped access control keeps each team to its own documents.',
        },
        {
            question: 'Do we actually need a RAG system?',
            answer: 'It is worth it if your team repeatedly hunts through PDFs, SOPs, policies or support history to answer the same questions. If your knowledge already fits on one page, you do not need one, and we will say so.',
        },
    ],
    related: ['whatsapp-ai-chatbot', 'ai-automation', 'ai-business-audit'],
};

/* ── 3. AI automation ───────────────────────────────────────────── */

const automation: ServicePage = {
    slug: 'ai-automation',
    serviceSlug: pipelines.slug,
    schemaPriceSlug: wa.slug,
    heroFacts: [
        { label: 'Starting at', value: { price: wa.slug } },
        { label: 'Delivered in', value: '2–6 weeks' },
        { label: 'Pricing', value: 'Fixed price per project' },
        { label: 'You own', value: 'Source code and cloud accounts' },
    ],
    eyebrow: 'AI automation',
    h1: 'AI automation for small businesses and startups',
    metaTitle: 'AI Automation for Small Businesses and Startups',
    metaDescription: `AI automation built at a fixed price: WhatsApp assistants from ${wa.priceFrom.IN}, document Q&A from ${rag.priceFrom.IN}, AI pipelines from ${pipelines.priceFrom.IN}. Bangalore studio.`,
    serviceType: 'AI automation and workflow development',
    blurb: 'Which repetitive work AI can take over, what we build for it and what it costs.',
    answer: `AI automation means using language models and software workflows to take over repetitive work: answering the same customer questions, searching documents, qualifying leads and extracting data from files. PandaPath scopes and builds it at fixed prices, starting from ${wa.priceFrom.IN} for a WhatsApp assistant, ${rag.priceFrom.IN} for a document assistant and ${pipelines.priceFrom.IN} for AI and delivery pipelines.`,
    sections: [
        {
            type: 'table',
            id: 'which-automation',
            heading: 'Which automation fits your problem?',
            intro: 'Start from the problem, not the technology. These are the five things PandaPath builds, with starting prices and typical delivery time.',
            head: ['If this is your problem', 'What we build', 'Starting at', 'Typical time'],
            rows: [
                [
                    'Customers ask the same questions all day, or enquiries go cold overnight',
                    'A WhatsApp AI assistant that answers, captures leads and hands over to a person',
                    { price: wa.slug },
                    wa.timeline,
                ],
                [
                    'Your team hunts through PDFs, SOPs and past tickets for answers',
                    'A RAG knowledge assistant with cited answers',
                    { price: rag.slug },
                    rag.timeline,
                ],
                [
                    'Manual batch work: extracting data from many files, cross-checking outputs, producing reports or media',
                    'AI batch pipelines with automated testing and delivery',
                    { price: pipelines.slug },
                    pipelines.timeline,
                ],
                [
                    'You need a whole web or mobile product with AI inside',
                    'A full-stack AI app',
                    { price: product.slug },
                    product.timeline,
                ],
                [
                    'You are not sure what is worth automating',
                    'An AI and architecture audit',
                    { price: audit.slug },
                    audit.timeline,
                ],
            ],
        },
        {
            type: 'prose',
            id: 'what-ai-is-good-at',
            heading: 'Where AI automation works, and where it does not',
            paragraphs: [
                'AI earns its place where the input is messy language: a customer message, a contract, a support history, a pile of documents. It is a poor fit where a fixed rule already does the job, and when that is true we say so on the first call.',
                'These are the kinds of work we build automation for.',
            ],
            bullets: [
                'Customer chat on WhatsApp, or on website chat and SMS, with leads pushed to your CRM and automatic follow-ups.',
                'Question answering over your own documents, with a citation on every answer.',
                'Operations dashboards that replace manual spreadsheet reconciliation and raise anomaly alerts.',
                'AI batch extraction with two-model cross-verification, resumable when a run fails halfway.',
                'Automated build, test and release pipelines with monitoring, so engineering work stops depending on manual steps.',
            ],
        },
        {
            type: 'steps',
            id: 'how-it-works',
            heading: 'How an automation project runs',
            intro: 'Every project follows the same five steps, with a fixed quote at the end of the first one.',
            steps: processSteps.map((step) => ({
                title: step.title,
                duration: step.duration,
                text: step.description,
            })),
        },
        {
            type: 'cost',
            id: 'cost',
            heading: 'What AI automation costs',
            paragraphs: [
                `Prices start at ${audit.priceFrom.IN} for the audit and ${wa.priceFrom.IN} for a first build, and each one is fixed once the scope is agreed. If you are unsure where to start, begin with the audit: the fee is credited in full against your first project.`,
                'Every quote shows estimated engineering hours so you know where the effort goes before work starts.',
            ],
            includes: effortCadence.map((item) => `${item.title}: ${item.detail}`),
        },
        {
            type: 'proof',
            id: 'examples',
            heading: 'Automation we have built',
            items: [
                {
                    label: 'Example build',
                    title: study('operations-analytics-platform').title,
                    text: study('operations-analytics-platform').description,
                    href: '/case-studies',
                    hrefLabel: 'See it on the case studies page',
                    tags: study('operations-analytics-platform').technologies,
                },
                {
                    label: 'Our own system, in development',
                    title: 'AI Analysis Workbench',
                    text: 'Internal multi-model extraction, blind JSON cross-verification, WebSocket batch telemetry and scheduled report exports.',
                    href: '/products/ai-analysis-workbench',
                    hrefLabel: 'See the product page',
                },
                {
                    label: 'Our own system, in development',
                    title: 'AI Video Pipeline',
                    text: 'Automated script-to-MP4 generation and local frame and transcript analysis, bridging GPU workflows and FFmpeg composition.',
                    href: '/products/ai-video-pipeline',
                    hrefLabel: 'See the product page',
                },
            ],
        },
    ],
    faqHeading: 'AI automation questions, answered',
    faqs: [
        {
            question: 'What can I automate with AI in a small business?',
            answer: 'The most common candidates are customer chat on WhatsApp (answering repeat questions, capturing leads, following up), searching your own documents in plain English, qualifying and routing enquiries into a CRM, and extracting data from large batches of files. If you are not sure which applies, the AI business audit exists to answer exactly that.',
        },
        {
            question: 'How is AI automation different from a rule-based workflow tool?',
            answer: 'Rule-based workflow tools move data between apps when fixed conditions are met. AI automation adds a language model for the steps where the input is free text or documents, such as understanding a customer message or reading a contract. Many projects use both: rules for the predictable steps and a model for the messy ones.',
        },
        {
            question: 'How much does AI automation cost?',
            answer: `It depends on what you automate. PandaPath's fixed prices start from ${priceText(wa.slug)} for a WhatsApp assistant, ${priceText(rag.slug)} for a RAG knowledge system, ${priceText(pipelines.slug)} for CI/CD and AI pipelines and ${priceText(product.slug)} for a full AI product, and the AI business audit is ${priceText(audit.slug)}. The exact price is fixed after a free 20-minute scoping call.`,
        },
        {
            question: 'How long does an automation project take?',
            answer: 'Two weeks for a WhatsApp assistant, three weeks for a RAG knowledge system, two to four weeks for pipelines and four to six weeks for a complete AI product. You get a working link to try within the first few days.',
        },
        {
            question: 'Do we need engineers on our side to run it?',
            answer: 'No. PandaPath builds, deploys and monitors it, and hands over the source code and a rollback path at launch. A month of fixes and tuning is included, after which you can stay on a retainer or take it in-house.',
        },
        {
            question: 'What if AI is not the right answer for my problem?',
            answer: 'Then we say so in the first call. A bad-fit project helps neither of us, and a simple non-AI automation is sometimes the better answer.',
        },
    ],
    related: ['whatsapp-ai-chatbot', 'rag-chatbot-development', 'ai-business-audit'],
};

/* ── 4. AI business audit ───────────────────────────────────────── */

const auditPage: ServicePage = {
    slug: 'ai-business-audit',
    serviceSlug: audit.slug,
    eyebrow: 'AI & architecture audit',
    h1: 'AI business audit: find where AI will actually pay off',
    metaTitle: 'AI Business Audit: Where Will AI Pay Off?',
    metaDescription: `A two-hour AI business audit with a senior engineer and a written report in 48 hours, ${audit.priceFrom.IN}. The fee is credited against your first build.`,
    serviceType: 'AI business audit and architecture review',
    heroFacts: [
        { label: 'Fixed price', value: { price: audit.slug } },
        { label: 'Session', value: '2 hours, live' },
        { label: 'Report', value: 'Within 48 hours' },
        { label: 'Fee', value: 'Credited against your first build' },
    ],
    blurb: 'Two hours and a written report on where AI will actually pay off in your business.',
    answer: `An AI business audit is a short working session that finds where AI and automation will genuinely pay off in a business, and where they will not. PandaPath's AI & Architecture Audit is two hours with the senior engineer who builds the work, followed by a written report within 48 hours, for ${audit.priceFrom.IN}. The fee is credited in full against your first build.`,
    sections: [
        {
            type: 'prose',
            id: 'what-happens',
            heading: 'What happens in the two hours',
            paragraphs: [
                'We review your product, workflows or codebase with you, then turn the session into clear effort estimates, priorities and an honest read on what to skip.',
                'Roughly 40% of the effort goes into the workflow deep dive, 35% into the effort and cost model and 25% into the written blueprint.',
            ],
        },
        {
            type: 'prose',
            id: 'what-you-get',
            heading: 'What you receive',
            paragraphs: ['A written report, delivered within 48 hours of the session.'],
            bullets: audit.features,
        },
        {
            type: 'fit',
            id: 'fit',
            heading: 'Who the audit is for',
            goodFor: [
                'You suspect AI could help your business but cannot tell where to start.',
                'You have a list of ideas and need them ranked by return.',
                'You want a second opinion on cost and effort before committing to a build.',
            ],
            notFor: [
                'You already know exactly what you want built. Skip the audit and book the free 20-minute scoping call instead.',
            ],
        },
        {
            type: 'steps',
            id: 'how-it-works',
            heading: 'How it works',
            steps: [
                {
                    title: 'Book a slot',
                    duration: 'Day 0',
                    text: 'Tell us about the business and what you want to look at, through the contact form or on WhatsApp.',
                },
                {
                    title: 'Working session',
                    duration: '2 hours',
                    text: 'A live deep dive on your workflows, product or codebase with the senior engineer who ships the work.',
                },
                {
                    title: 'Written report',
                    duration: 'Within 48 hours',
                    text: 'Your top three high-ROI builds or fixes, each with an honest cost, engineering effort and timeline, plus a recommended stack and build order.',
                },
                {
                    title: 'Your decision',
                    duration: 'No lock-in',
                    text: 'Build with PandaPath, take the report to another team, or decide not to build. If you build with us, the audit fee comes off the first project.',
                },
            ],
        },
        {
            type: 'cost',
            id: 'cost',
            heading: 'What the audit costs',
            paragraphs: [
                `The audit is ${audit.priceFrom.IN}, fixed. The fee is credited in full against your first build with PandaPath, so if you go ahead the audit costs nothing extra.`,
            ],
            includes: [
                'Two-hour session with a senior engineer',
                'Written report within 48 hours',
                'Honest cost, effort and timeline for each recommended build',
                'Recommended stack and build order, with no agency lock-in',
            ],
        },
    ],
    faqHeading: 'AI business audit questions, answered',
    faqs: [
        {
            question: 'How much does the AI business audit cost?',
            answer: `The AI & Architecture Audit is ${priceText(audit.slug)}. It is a two-hour working session followed by a written report within 48 hours, and the fee is credited in full against your first project if you go ahead.`,
        },
        {
            question: 'Do I have to build with PandaPath afterwards?',
            answer: 'No. The report recommends a stack and a build order without agency lock-in, so you can take it to any team, or decide not to build at all.',
        },
        {
            question: 'What does the written report contain?',
            answer: 'Your top three high-ROI builds or fixes, with an honest cost, engineering effort and timeline for each, a recommended stack and build order, and a plain note on what to skip.',
        },
        {
            question: 'How is the audit different from the free scoping call?',
            answer: 'The free 20-minute call is usually enough to tell you whether AI solves a specific problem, roughly what it costs and how long it takes. The audit is for when you do not yet know which problem to solve: two hours on your workflows, then a written, ranked report.',
        },
        {
            question: 'What should I prepare?',
            answer: 'Be ready to walk through the workflows you want to look at, or give access to your product or codebase if that is what we are reviewing. We confirm the details when you book.',
        },
    ],
    related: ['ai-automation', 'whatsapp-ai-chatbot', 'ai-app-development'],
};

/* ── 5. AI app development ──────────────────────────────────────── */

const appPage: ServicePage = {
    slug: 'ai-app-development',
    serviceSlug: product.slug,
    eyebrow: 'AI app development',
    h1: 'AI app development for startups: web and mobile, built end to end',
    metaTitle: 'AI App Development for Startups in India',
    metaDescription: `Web or mobile AI app development from ${product.priceFrom.IN}, fixed price, 4 to 6 weeks, source code handed over. Built by a Bangalore AI product studio.`,
    serviceType: 'AI app and product development',
    blurb: 'Web or mobile products with AI built in, from design to a live deployment.',
    answer: `AI app development means building a complete web or mobile product with AI built in: an assistant, search, analysis or document extraction, plus the backend, deployment and monitoring around it. PandaPath builds these end to end in Bangalore from ${product.priceFrom.IN}, in four to six weeks, and hands over the full source code.`,
    sections: [
        {
            type: 'prose',
            id: 'what-is-included',
            heading: 'What a full AI product build includes',
            paragraphs: [
                'One team, one codebase, from product design to a live deployment. You work directly with the senior engineer who builds it, with no account manager in between.',
            ],
            bullets: product.features,
        },
        {
            type: 'proof',
            id: 'products',
            heading: 'Products we have built ourselves',
            intro: 'We build our own products as well as client work. Each is shown at its real stage, and the status below is the one on its product page.',
            items: [
                {
                    label: 'Closed testing',
                    title: 'PandaPay',
                    text: 'An India-focused card advisor and spend tracker for Android and iOS that turns bank SMS into tidy transactions, compares card rewards and recommends the right card at checkout.',
                    href: '/products/pandapay',
                    hrefLabel: 'See PandaPay',
                },
                {
                    label: 'Demo',
                    title: 'Flockivo',
                    text: 'A full-stack web platform that pairs local businesses with hyper-local creator squads, with public business and creator portals, semantic matching and an internal operations console.',
                    href: '/products/flockivo',
                    hrefLabel: 'See Flockivo',
                },
                {
                    label: 'In development',
                    title: 'PandaPal',
                    text: 'A privacy-first AI calendar, voice planner and meeting assistant for Android, iOS and macOS, running speech-to-text, an on-device language model and local RAG.',
                    href: '/products/pandapal',
                    hrefLabel: 'See PandaPal',
                },
                {
                    label: 'In development',
                    title: 'QuantBoard',
                    text: 'A real-time Indian index options research terminal for the web, with live Open Interest chart overlays, multi-factor morning briefs, paper trading and historical market snapshots.',
                    href: '/products/quantboard',
                    hrefLabel: 'See QuantBoard',
                },
            ],
        },
        {
            type: 'fit',
            id: 'fit',
            heading: 'Is a custom AI app right for you?',
            goodFor: [
                'You are a founder with a product where AI is core, and you need it live in weeks rather than quarters.',
                'You have an existing product and want to add AI features, such as search, chat, summarisation, recommendations or document processing, against your current stack.',
            ],
            notFor: [
                'You are testing an idea or building a personal project. A no-code tool is genuinely fine there. A fixed-price build starts to pay off once real customers depend on it, it must talk to your other systems, or every new feature means fighting the platform.',
                'You want a long-term technical partner for equity rather than a paid build. That is a different arrangement, described on the technical co-founder page.',
            ],
        },
        {
            type: 'steps',
            id: 'how-it-works',
            heading: 'How a full AI product build runs',
            intro:
                'A complete build takes four to six weeks and roughly 140 to 220 engineering hours: about 35% on app screens and flows, 45% on the AI and backend core, and 20% on CI/CD and stabilisation. You get a live staging link and an engineering update every Friday.',
            steps: processSteps.map((step) => ({
                title: step.title,
                duration: step.duration,
                text: step.description,
            })),
        },
        {
            type: 'cost',
            id: 'cost',
            heading: 'What AI app development costs',
            paragraphs: [
                `A full-stack AI or mobile app starts at ${product.priceFrom.IN} as a fixed price, agreed before work starts. Only a genuinely new piece of scope added mid-build gets its own transparent estimate.`,
            ],
            includes: [
                'Web app or cross-platform Android and iOS app',
                'Production AI workflows: chat, retrieval, analysis, automation',
                'Containerised cloud deployment with monitoring and error tracking',
                'Weekly working builds and effort updates',
                'Full source code, deployed in your own cloud accounts',
                '30 days of post-launch stabilisation',
            ],
        },
    ],
    faqHeading: 'AI app development questions, answered',
    faqs: [
        {
            question: 'How much does AI app development cost in India?',
            answer: `PandaPath's full-stack AI and mobile app builds start from ${priceText(product.slug)} as a fixed price agreed before work starts, with a complete build taking four to six weeks. A smaller first step, such as a WhatsApp assistant, starts from ${priceText(wa.slug)}.`,
        },
        {
            question: 'How long does it take to build an AI app?',
            answer: 'Four to six weeks for a complete product. You get a working link to try within the first few days and a live staging build with an engineering update every Friday.',
        },
        {
            question: 'Can you build both web and mobile apps?',
            answer: 'Yes. A build can be a web app or a cross-platform Android and iOS mobile app, with the backend APIs, AI features, CI/CD and cloud deployment around it. The usual stack is Next.js, React Native or Flutter, Python, AI model APIs and a cloud host.',
        },
        {
            question: 'Can you add AI to a product I already have?',
            answer: 'Yes. We can add AI features such as search, chat, summarisation, recommendations or document processing to an existing product, working against your current stack rather than asking you to rewrite it.',
        },
        {
            question: 'Who owns the code and the data?',
            answer: 'You do. Source code is handed over at launch, deployments run in your own cloud accounts, and your data is never used to train a public model. There is no vendor lock-in: you can take the project in-house or to another team at any point.',
        },
        {
            question: 'Should I build with no-code or hire a team?',
            answer: 'A no-code tool is genuinely fine for a personal project or a first test of an idea. It stops being fine once real customers depend on it, it needs to talk to your other business systems, or every new feature means fighting the platform. That is usually when a fixed-price build ends up cheaper than the hours lost debugging a no-code builder.',
        },
    ],
    related: ['ai-automation', 'rag-chatbot-development', 'ai-business-audit'],
};

/* ── Registry ───────────────────────────────────────────────────── */

export const servicePages: ServicePage[] = [whatsapp, ragPage, automation, auditPage, appPage];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

/** The detail page for a services-catalogue entry, if one exists (used for internal links). */
export const servicePageFor = (serviceSlug: string) =>
    servicePages.find((p) => p.serviceSlug === serviceSlug);

// Build-time guard: the link map used by client components must match the pages.
for (const page of servicePages) {
    if (SERVICE_DETAIL_PATH[page.serviceSlug] !== `/services/${page.slug}`) {
        throw new Error(`service-links.ts disagrees with service-pages.ts for "${page.serviceSlug}"`);
    }
}
if (Object.keys(SERVICE_DETAIL_PATH).length !== servicePages.length) {
    throw new Error('service-links.ts and service-pages.ts list a different number of pages');
}

/* ── FAQ for the /services index page ───────────────────────────── */

export const servicesIndexFaqs: ServicePageFaq[] = [
    {
        question: 'Which PandaPath service should I start with?',
        answer: `If customers message you all day, start with a WhatsApp AI assistant (from ${priceText(wa.slug)}, about two weeks). If your team hunts through documents for answers, a RAG knowledge system (from ${priceText(rag.slug)}, about three weeks). If you are not sure which one pays off, the AI & Architecture Audit (${priceText(audit.slug)}) ranks the options in a written report, and its fee is credited against your first build.`,
    },
    {
        question: 'Is the price really fixed?',
        answer: 'Yes. Every quote is a fixed price agreed before work starts. Only an explicit new piece of scope added mid-build gets its own transparent estimate, and bugs or surprises do not change the quote.',
    },
    {
        question: 'What do I get at the end of a project?',
        answer: 'A live deployment in your own cloud accounts, the full source code, and 30 days of fixes and tuning. During the build you get a working staging link and an engineering update every Friday.',
    },
    {
        question: 'Do you only build chatbots?',
        answer: 'No. Alongside WhatsApp assistants and RAG knowledge systems, PandaPath builds websites, frontend-to-backend platforms, full-stack AI and mobile apps, and CI/CD and AI pipelines. Each service on this page has its own starting price, and the AI services have a dedicated guide.',
    },
];
