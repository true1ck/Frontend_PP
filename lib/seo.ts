import { SITE, services, faqs, caseStudies } from './content';
import { products } from './products';
import { SERVICE_PAGES_REVIEWED, servicePageFor, type ServicePage } from './service-pages';
import { SAME_AS, ORG_FACTS } from './entity';

/**
 * Structured-data builders.
 *
 * Everything reads from lib/content.ts, so the prices and timelines Google
 * indexes are literally the same strings rendered on the page. Mismatched
 * schema is a manual-action risk, not just an inaccuracy.
 */

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

/** Where a catalogue entry lives: its own page if it has one, else the anchor on /services. */
const serviceUrl = (slug: string) => {
    const page = servicePageFor(slug);
    return page ? `${SITE.url}/services/${page.slug}` : `${SITE.url}/services#${slug}`;
};

/** Starting prices are minimums: the fixed price is agreed after scoping. */
const startingPrice = (price: string) => ({
    '@type': 'PriceSpecification',
    priceCurrency: 'INR',
    minPrice: price.replace(/[₹,]/g, ''),
});

/**
 * Social share image, referenced explicitly on every page.
 *
 * This used to be the `opengraph-image.tsx` file-convention route. Two bugs
 * with that approach: (1) under `output: 'export'`, Next writes it to a file
 * with no extension, so nginx serves it with no Content-Type header at all —
 * WhatsApp/LinkedIn/Slack scrapers can silently refuse to render it; (2) any
 * page that declares its own `openGraph` object (about, services,
 * case-studies, contact, process-tech) replaces the inherited object
 * wholesale and loses the auto-injected image, so those pages shared with
 * zero image. A static PNG under /public with a real extension plus an
 * explicit `images` array on every page's metadata sidesteps both.
 */
export const OG_IMAGE = {
    url: `${SITE.url}/images/og-cover.png`,
    width: 1200,
    height: 630,
    alt: 'PandaPath — AI products for startups, shipped in weeks.',
};

/**
 * Same "replaces wholesale" problem as OG_IMAGE above, but for og:type,
 * og:locale and og:site_name: any page with its own `openGraph` object drops
 * these unless it redeclares them. Spread this into every page's openGraph.
 */
export const OG_DEFAULTS = {
    type: 'website' as const,
    locale: 'en_IN',
    siteName: 'PandaPath',
};

export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'PandaPath AI Studio',
    url: SITE.url,
    logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/images/logo.png`,
        width: 256,
        height: 246,
    },
    image: `${SITE.url}/images/logo.png`,
    description:
        'PandaPath is an AI product studio building AI chatbots, automation, and full-stack AI products for startups. Fixed pricing from ₹25,000, delivered in 2–4 weeks.',
    slogan: SITE.tagline,
    email: SITE.email,
    telephone: SITE.phone,
    priceRange: '₹₹',
    address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
    },
    areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'City', name: 'Bangalore' },
        { '@type': 'City', name: 'Mumbai' },
        { '@type': 'City', name: 'Delhi' },
        { '@type': 'City', name: 'Hyderabad' },
        { '@type': 'City', name: 'Pune' },
    ],
    knowsAbout: [
        'WhatsApp Business API chatbot development',
        'WhatsApp AI chatbots for customer support and lead capture',
        'Retrieval-augmented generation (RAG)',
        'AI automation for small businesses and startups',
        'Large language model integration',
        'AI product development',
        'Full-stack web and mobile development',
    ],
    // Only profiles marked live in lib/entity.ts. Placeholders for the rest live there.
    sameAs: SAME_AS,
    ...(ORG_FACTS.foundingDate ? { foundingDate: ORG_FACTS.foundingDate } : {}),
    ...(ORG_FACTS.numberOfEmployees
        ? { numberOfEmployees: { '@type': 'QuantitativeValue', ...ORG_FACTS.numberOfEmployees } }
        : {}),
    ...(ORG_FACTS.founder
        ? {
              founder: {
                  '@type': 'Person',
                  name: ORG_FACTS.founder.name,
                  jobTitle: ORG_FACTS.founder.jobTitle,
                  ...(ORG_FACTS.founder.sameAs ? { sameAs: ORG_FACTS.founder.sameAs } : {}),
              },
          }
        : {}),
    contactPoint: [
        {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: SITE.email,
            telephone: SITE.phone,
            areaServed: 'IN',
            availableLanguage: ['English', 'Hindi'],
        },
    ],
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
        },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI development services',
        itemListElement: services.map((service) => ({
            '@type': 'Offer',
            name: service.title,
            description: service.description,
            priceCurrency: 'INR',
            priceSpecification: startingPrice(service.priceFrom.IN),
            url: serviceUrl(service.slug),
        })),
    },
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE.url,
    name: SITE.name,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
};

/**
 * FAQPage markup for a visible FAQ block. The questions and answers passed in
 * must be the exact strings rendered on the page (the FAQ component and this
 * builder both read the same array), because markup that does not match the
 * page is worse than no markup. Google stopped showing FAQ rich results, so
 * this is for other consumers (AI assistants, other engines), not a SERP
 * feature.
 */
export const faqPageSchema = (items: { question: string; answer: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
        },
    })),
});

export const faqSchema = faqPageSchema(faqs);

/**
 * WebPage + Service for one of the detail pages under /services. The starting
 * price is expressed as a minimum (`minPrice`) rather than as `price`, since
 * the real price is fixed per project after a scoping call.
 */
export const serviceDetailSchema = (page: ServicePage) => {
    const url = `${SITE.url}/services/${page.slug}`;
    const priced = services.find((s) => s.slug === (page.schemaPriceSlug ?? page.serviceSlug));
    const minPrice = priced ? priced.priceFrom.IN.replace(/[₹,]/g, '') : undefined;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: page.h1,
                description: page.answer,
                inLanguage: 'en-IN',
                isPartOf: { '@id': SITE_ID },
                about: { '@id': `${url}#service` },
                dateModified: SERVICE_PAGES_REVIEWED,
            },
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: page.serviceType,
                serviceType: page.serviceType,
                description: page.answer,
                url,
                mainEntityOfPage: { '@id': `${url}#webpage` },
                provider: {
                    '@type': ['Organization', 'ProfessionalService'],
                    '@id': ORG_ID,
                    name: SITE.name,
                    url: SITE.url,
                },
                areaServed: { '@type': 'Country', name: 'India' },
                ...(minPrice
                    ? {
                          offers: {
                              '@type': 'Offer',
                              url,
                              priceCurrency: 'INR',
                              description:
                                  'Starting price. The fixed price is agreed after a free 20-minute scoping call.',
                              priceSpecification: {
                                  '@type': 'PriceSpecification',
                                  priceCurrency: 'INR',
                                  minPrice,
                              },
                          },
                      }
                    : {}),
            },
        ],
    };
};

export const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AI development services by PandaPath',
    itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            serviceType: service.summary,
            provider: { '@id': ORG_ID },
            areaServed: { '@type': 'Country', name: 'India' },
            url: serviceUrl(service.slug),
            offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                priceSpecification: startingPrice(service.priceFrom.IN),
            },
        },
    })),
};

export const caseStudiesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'PandaPath sample builds',
    itemListElement: caseStudies.map((study, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
            '@type': 'CreativeWork',
            name: study.title,
            description: study.description,
            about: study.category,
            creator: { '@id': ORG_ID },
        },
    })),
};

export const productsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'PandaPath products',
    itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
            '@type': 'CreativeWork',
            name: product.name,
            description: product.summary,
            url: `${SITE.url}/products/${product.slug}`,
            ...(product.basedOn ? { isBasedOn: product.basedOn } : { creator: { '@id': ORG_ID } }),
        },
    })),
};

/** Breadcrumbs help Google render the URL path instead of a bare link. */
export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE.url}${crumb.path === '/' ? '' : crumb.path}`,
    })),
});
