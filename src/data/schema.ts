// =============================================================================
// JSON-LD structured data builders.
// This is the backbone of AEO (Answer Engine Optimization) and GEO (Generative
// Engine Optimization): it tells Google, Bing, ChatGPT, Perplexity, and Gemini
// *exactly* who this business is, where it operates, and what questions it
// answers — in a machine-readable form they trust over prose.
// =============================================================================

import { site } from './site';

const abs = (path: string) => new URL(path, site.url).href;

// Stable @id for the organization so every schema block references one entity.
const ORG_ID = `${site.url}/#realestateagent`;

/** RealEstateAgent + LocalBusiness identity. Emit once, site-wide (in layout). */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': ORG_ID,
    name: `${site.brand} — ${site.agent.name}`,
    legalName: site.legalName,
    description:
      'Hyperlocal McKinney, Texas real estate experts helping buyers and sellers across Stonebridge Ranch, Craig Ranch, Adriatica Village, historic downtown, and beyond.',
    url: site.url,
    logo: abs('/images/logo.png'),
    image: abs(site.agent.image),
    telephone: site.agent.phone,
    email: site.agent.email,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.office.streetAddress,
      addressLocality: site.office.addressLocality,
      addressRegion: site.office.addressRegion,
      postalCode: site.office.postalCode,
      addressCountry: site.office.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.office.latitude,
      longitude: site.office.longitude,
    },
    areaServed: site.areasServed.map((name) => ({
      '@type': 'City',
      name,
    })),
    knowsAbout: [
      'McKinney TX real estate',
      'Stonebridge Ranch homes for sale',
      'Craig Ranch homes for sale',
      'Adriatica Village',
      'McKinney ISD schools',
      'Collin County housing market',
      'First-time home buyers',
      'Luxury homes McKinney',
    ],
    sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin],
    employee: {
      '@type': 'RealEstateAgent',
      name: site.agent.name,
      jobTitle: site.agent.title,
      email: site.agent.email,
      telephone: site.agent.phone,
      image: abs(site.agent.image),
    },
  };
}

/** WebSite schema with SearchAction — enables sitelinks search box. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.brand,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

/** FAQPage — the single highest-leverage schema for AEO and "People Also Ask". */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** BreadcrumbList — clarifies site hierarchy for crawlers and rich results. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** A neighborhood as a Place — fuels hyperlocal entity understanding. */
export function placeSchema(n: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: `${n.name}, McKinney, Texas`,
    description: n.description,
    url: abs(`/neighborhoods/${n.slug}`),
    containedInPlace: {
      '@type': 'City',
      name: 'McKinney',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'McKinney',
        addressRegion: 'TX',
        addressCountry: 'US',
      },
    },
  };
}

/** WebPage / Article wrapper tying a page to the org entity. */
export function webPageSchema(opts: {
  title: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'WebPage',
    name: opts.title,
    description: opts.description,
    url: abs(opts.path),
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}
