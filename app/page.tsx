import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import TechGrid from '@/components/TechGrid';
import JsonLd from '@/components/JsonLd';
import { organizationSchema, websiteSchema, faqSchema, servicesSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';
import { SITE } from '@/lib/content';

export const metadata: Metadata = {
  // Search Console (11 Sep to 9 Dec 2026) showed every impression was for the
  // brand name and none for a service, so the title now carries the two things
  // a buyer types: the service (AI chatbot / WhatsApp bot) and the city. The
  // earlier generic "AI development agency" wording ranked for nothing. Stays
  // at 60 characters, the point where Google starts to truncate. The homepage
  // uses the `default` title rather than the " · PandaPath" template, so the
  // brand sits here.
  title: 'AI Chatbot & WhatsApp Bot Development, Bangalore | PandaPath',
  description:
    'PandaPath is a Bangalore AI studio building WhatsApp chatbots, RAG assistants and AI products for startups. Fixed price from ₹25,000, live in 2–4 weeks.',
  alternates: { canonical: '/' },
  openGraph: {
    ...OG_DEFAULTS,
    // OG titles are standalone (no template, no truncation limit), so this one
    // can be longer and more descriptive than the <title>.
    title: 'PandaPath — AI Products for Startups, Shipped in Weeks',
    description:
      'AI chatbots, automation, and full-stack AI builds for startups. Fixed pricing from ₹25,000, live in 2–4 weeks — direct access to the engineer who builds it.',
    url: SITE.url,
    images: [OG_IMAGE],
  },
  twitter: { images: [OG_IMAGE.url] },
};

// Below-the-fold sections stay lazy so the hero (and its WebGL background)
// gets the initial bundle to itself.
const WhoWeAre = dynamic(() => import('@/components/WhoWeAre'));
const FeaturedProducts = dynamic(() => import('@/components/FeaturedProducts'));
const ServicesOverview = dynamic(() => import('@/components/ServicesOverview'));
const CoFounderTeaser = dynamic(() => import('@/components/CoFounderTeaser'));
const OurProcess = dynamic(() => import('@/components/OurProcess'));
const FAQ = dynamic(() => import('@/components/FAQ'));
const CallToAction = dynamic(() => import('@/components/CallToAction'));

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={servicesSchema} />
      <JsonLd data={faqSchema} />

      <Hero />
      <WhoWeAre />
      <FeaturedProducts />
      <ServicesOverview />
      <CoFounderTeaser />
      <OurProcess />

      <Section id="tech-stack" aura>
        <SectionHeading
          eyebrow="Technology"
          title="The stack we build on"
          description="Boring, proven tools chosen because they are fast to build with and cheap for you to maintain after we hand over."
        />
        <div className="mt-12">
          <TechGrid />
        </div>
      </Section>

      <FAQ />
      <CallToAction />
    </>
  );
}
