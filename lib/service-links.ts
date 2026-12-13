/**
 * Which services in lib/content.ts have their own detail page, and where.
 *
 * Kept as a tiny module on its own so client components (the services
 * catalogue, the homepage overview) can link to the pages without pulling the
 * whole page copy in lib/service-pages.ts into the browser bundle.
 * lib/service-pages.ts checks at build time that this map and its own page
 * list agree.
 */
export const SERVICE_DETAIL_PATH: Record<string, string> = {
    'whatsapp-ai-bot': '/services/whatsapp-ai-chatbot',
    'rag-knowledge-system': '/services/rag-chatbot-development',
    'ai-devops-pipelines': '/services/ai-automation',
    'ai-business-audit': '/services/ai-business-audit',
    'full-ai-product-build': '/services/ai-app-development',
};
