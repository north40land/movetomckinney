// =============================================================================
// SINGLE SOURCE OF TRUTH for business identity (NAP), brand, and contact data.
// Feeds page content AND JSON-LD structured data so the two never disagree —
// which is exactly what Google, AEO/answer engines, and LLMs reward.
// Update these values once and they propagate site-wide.
// =============================================================================

export const site = {
  brand: 'McKinney Living',
  legalName: 'North Realty Group TX',
  tagline: 'Your McKinney, Texas Real Estate Insiders',
  // Used for canonical/OG/JSON-LD. MUST match astro.config.mjs `site`.
  url: 'https://www.mckinneytxliving.com',
  agent: {
    name: 'Jason Northcutt',
    title: 'REALTOR®, North Realty Group TX',
    email: 'jason@northrealtygrouptx.com',
    phone: '+1-469-555-0140', // TODO: replace with real published phone number
    phoneDisplay: '(469) 555-0140',
    image: '/images/jason-northcutt.jpg',
  },
  office: {
    streetAddress: '101 E Louisiana St', // TODO: confirm real office address
    addressLocality: 'McKinney',
    addressRegion: 'TX',
    postalCode: '75069',
    addressCountry: 'US',
    // Geo center of McKinney historic square — used for LocalBusiness geo.
    latitude: 33.1976,
    longitude: -96.6155,
  },
  // The exact areas served — fuels hyperlocal "areaServed" structured data.
  areasServed: [
    'McKinney',
    'Stonebridge Ranch',
    'Craig Ranch',
    'Adriatica Village',
    'Tucker Hill',
    'Historic Downtown McKinney',
    'Eldorado',
    'Allen',
    'Fairview',
    'Prosper',
    'Melissa',
    'Princeton',
  ],
  social: {
    facebook: 'https://www.facebook.com/northrealtygrouptx',
    instagram: 'https://www.instagram.com/northrealtygrouptx',
    linkedin: 'https://www.linkedin.com/company/north-realty-group-tx',
  },
  // Fair Housing compliance line — required, surfaced in footer.
  fairHousing:
    'North Realty Group TX is committed to and abides by the Fair Housing Act and Equal Opportunity Act. All real estate advertised is subject to the Fair Housing Act.',
} as const;

export type Neighborhood = {
  slug: string;
  name: string;
  shortName: string;
  blurb: string;
  description: string;
  priceRange: string;
  vibe: string;
  highlights: string[];
  schools: string[];
  bestFor: string;
  faqs: { q: string; a: string }[];
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: 'stonebridge-ranch',
    name: 'Stonebridge Ranch',
    shortName: 'Stonebridge Ranch',
    blurb:
      'A 5,500-acre master-planned community wrapped around two championship golf courses, the Beach & Tennis Club, and miles of trails.',
    description:
      'Stonebridge Ranch is McKinney’s flagship master-planned community — more than 5,500 acres of resort-style living in West McKinney. Residents enjoy the Aquatic Center with its sand beach, the Beach & Tennis Club, two championship golf courses (The Ranch and The Dye), and over 30 miles of hike-and-bike trails. Architecture ranges from approachable family homes to gated luxury estates around Mallard Lake.',
    priceRange: 'Mid $400Ks to $2M+',
    vibe: 'Resort-style, amenity-rich, family-anchored',
    highlights: [
      'Beach & Tennis Club with sand-bottom Aquatic Center',
      'Two championship golf courses: The Ranch & The Dye',
      '30+ miles of trails and greenbelts',
      'Active HOA with year-round community events',
    ],
    schools: ['McKinney ISD', 'Prosper ISD (western sections)'],
    bestFor: 'Families and golf-loving buyers who want amenities at their door',
    faqs: [
      {
        q: 'How much are homes in Stonebridge Ranch in McKinney?',
        a: 'Homes in Stonebridge Ranch typically range from the mid $400,000s for established single-family homes to well over $2 million for custom estates around Mallard Lake and the gated enclaves. Townhomes and patio homes occasionally list in the high $300,000s.',
      },
      {
        q: 'What school district is Stonebridge Ranch in?',
        a: 'Most of Stonebridge Ranch is served by McKinney ISD, while some western sections fall within Prosper ISD. Always verify the specific attendance zone for an individual address before purchasing.',
      },
    ],
  },
  {
    slug: 'craig-ranch',
    name: 'Craig Ranch',
    shortName: 'Craig Ranch',
    blurb:
      'A walkable, mixed-use community in southwest McKinney anchored by the TPC golf course and the Craig Ranch sports complex.',
    description:
      'Craig Ranch is a modern, mixed-use master-planned community in southwest McKinney near the Sam Rayburn Tollway. It is built around the TPC Craig Ranch golf course (home to a PGA TOUR event), the sprawling Craig Ranch Fitness & Spa, and a walkable village of restaurants, offices, and parks. Housing skews newer — contemporary single-family homes, luxury townhomes, and lock-and-leave residences popular with professionals.',
    priceRange: 'High $300Ks to $1.5M+',
    vibe: 'Modern, walkable, professional, golf-and-fitness focused',
    highlights: [
      'TPC Craig Ranch — host of a PGA TOUR event',
      'Craig Ranch Fitness & Spa, one of the largest in DFW',
      'Walkable village with dining and offices',
      'Quick Tollway access to Plano, Frisco, and DFW Airport',
    ],
    schools: ['Frisco ISD', 'McKinney ISD (eastern sections)'],
    bestFor: 'Professionals and commuters who want newer, lower-maintenance homes',
    faqs: [
      {
        q: 'Is Craig Ranch a good place to live in McKinney?',
        a: 'Craig Ranch is consistently popular with professionals and commuters thanks to its walkability, newer construction, TPC golf course, large fitness club, and fast Sam Rayburn Tollway access to Plano, Frisco, and DFW Airport. It offers a more urban, lock-and-leave lifestyle than McKinney’s traditional suburban neighborhoods.',
      },
      {
        q: 'What school district serves Craig Ranch?',
        a: 'Much of Craig Ranch is zoned to Frisco ISD, with some eastern portions in McKinney ISD. Confirm the exact attendance boundaries for any specific home.',
      },
    ],
  },
  {
    slug: 'adriatica-village',
    name: 'Adriatica Village',
    shortName: 'Adriatica',
    blurb:
      'A one-of-a-kind Croatian-inspired village with a lighthouse, harbor, chapel, and Mediterranean-style residences.',
    description:
      'Adriatica Village is unlike anywhere else in Texas — a Croatian seaside village re-created in the heart of McKinney, complete with a lighthouse, a man-made harbor on Lake Adriatica, a stone chapel, and cobblestone streets. The community blends boutique dining, shops, and offices with luxury condominiums, villas, and waterfront residences. It is one of McKinney’s most photographed and sought-after addresses.',
    priceRange: '$500Ks to $2M+',
    vibe: 'Mediterranean, boutique, walkable, distinctive',
    highlights: [
      'Iconic lighthouse and working harbor on Lake Adriatica',
      'St. Tropez-style chapel and event spaces',
      'Boutique restaurants, wine bars, and shops on-site',
      'Luxury villas and waterfront condominiums',
    ],
    schools: ['McKinney ISD'],
    bestFor: 'Buyers wanting a distinctive, walkable, low-maintenance lifestyle',
    faqs: [
      {
        q: 'What is Adriatica Village in McKinney?',
        a: 'Adriatica Village is a Croatian-inspired master-planned community in McKinney, Texas, modeled after a Mediterranean seaside town. It features a lighthouse, a harbor on Lake Adriatica, a stone chapel, cobblestone streets, boutique dining and shops, and luxury villas and condominiums — making it one of the most unique places to live in North Texas.',
      },
      {
        q: 'Can you buy a home in Adriatica Village?',
        a: 'Yes. Adriatica offers luxury condominiums, villas, and waterfront residences for sale, typically ranging from the $500,000s into the multi-millions depending on size and water frontage. Inventory is limited and moves quickly, so working with a local agent is key.',
      },
    ],
  },
  {
    slug: 'historic-downtown-mckinney',
    name: 'Historic Downtown McKinney',
    shortName: 'Downtown',
    blurb:
      'McKinney’s walkable cultural heart — a celebrated historic square ringed by Victorian and Craftsman homes.',
    description:
      'Historic Downtown McKinney is the soul of the city: a beautifully preserved courthouse square named one of the best in America, surrounded by tree-lined streets of restored Victorian, Craftsman, and Prairie-style homes. Residents walk to chef-driven restaurants, the McKinney Performing Arts Center, breweries, antique shops, and a year-round calendar of festivals. Homes here carry character, history, and walkability you cannot replicate in newer subdivisions.',
    priceRange: '$400Ks to $1.5M+ (historic homes)',
    vibe: 'Historic, walkable, eclectic, community-driven',
    highlights: [
      'Award-winning historic courthouse square',
      'Walk to dining, breweries, shops, and the arts center',
      'Restored Victorian and Craftsman architecture',
      'Year-round festivals, markets, and Oktoberfest',
    ],
    schools: ['McKinney ISD'],
    bestFor: 'Buyers who value character, history, and a walkable lifestyle',
    faqs: [
      {
        q: 'What makes Downtown McKinney special?',
        a: 'Downtown McKinney is built around a nationally recognized historic courthouse square filled with locally owned restaurants, breweries, boutiques, and the McKinney Performing Arts Center. The surrounding neighborhoods feature restored Victorian and Craftsman homes on tree-lined streets, plus a packed calendar of festivals — a walkable, historic lifestyle that is rare in the DFW suburbs.',
      },
      {
        q: 'Are historic homes in Downtown McKinney expensive?',
        a: 'Restored historic homes near the square typically range from the $400,000s to over $1.5 million, depending on size, lot, and the quality of restoration. Many are protected within the historic district, which can affect renovations — a local agent can guide you through the details.',
      },
    ],
  },
  {
    slug: 'tucker-hill',
    name: 'Tucker Hill',
    shortName: 'Tucker Hill',
    blurb:
      'A traditional-neighborhood-design community of front-porch homes, parks, and a true small-town feel.',
    description:
      'Tucker Hill is a Traditional Neighborhood Development (TND) in McKinney designed around front porches, tree-lined streets, pocket parks, and a tight-knit community feel. Inspired by classic American small towns, homes emphasize timeless architecture, alley-loaded garages, and walkability to greens and gathering spaces. It appeals to buyers who want charm and connection over cul-de-sac sprawl.',
    priceRange: 'Mid $500Ks to $1.2M+',
    vibe: 'Charming, walkable, front-porch, community-first',
    highlights: [
      'Traditional Neighborhood Design with front porches',
      'Pocket parks, greens, and community gathering spaces',
      'Timeless architecture with alley-loaded garages',
      'Strong sense of community and neighbor connection',
    ],
    schools: ['McKinney ISD'],
    bestFor: 'Buyers who want timeless charm and a true neighborhood feel',
    faqs: [
      {
        q: 'What is Tucker Hill in McKinney known for?',
        a: 'Tucker Hill is known for its Traditional Neighborhood Design — front-porch homes, tree-lined streets, pocket parks, and a deliberate small-town community feel. It attracts buyers who prefer timeless architecture and walkable connection over standard suburban subdivisions.',
      },
      {
        q: 'How much do homes cost in Tucker Hill?',
        a: 'Homes in Tucker Hill generally range from the mid $500,000s to over $1.2 million, depending on size, lot, and finish level. Because the community is design-controlled, homes tend to hold their character and curb appeal well over time.',
      },
    ],
  },
];

// Site-wide FAQ pool — powers the FAQ section AND FAQPage structured data,
// which is what gets pulled into Google "People Also Ask" and AI answers.
export const siteFaqs = [
  {
    q: 'Is McKinney, TX a good place to live?',
    a: 'Yes — McKinney is consistently ranked among the best places to live in America by Money magazine and others. Residents are drawn to its top-rated McKinney ISD schools, historic walkable downtown, strong job market, lower cost of living than neighboring Frisco and Plano, and a wide range of neighborhoods from resort-style master plans to charming historic homes.',
  },
  {
    q: 'What is the average home price in McKinney, Texas?',
    a: 'McKinney’s median home price typically runs in the high $400,000s to low $500,000s, though it varies widely by neighborhood — from the high $300,000s for townhomes in Craig Ranch to multi-million-dollar estates in Stonebridge Ranch and Adriatica. For a current, address-specific valuation, request a free home value report.',
  },
  {
    q: 'What school district is McKinney, TX in?',
    a: 'Most of McKinney is served by the highly rated McKinney ISD, while parts of the city fall within Prosper ISD, Frisco ISD, or Allen ISD depending on location. Because boundaries cut through neighborhoods, always confirm the exact attendance zone for a specific address before buying.',
  },
  {
    q: 'How far is McKinney from Dallas?',
    a: 'McKinney sits about 32 miles north of downtown Dallas, roughly a 35–45 minute drive via US-75 (Central Expressway) depending on traffic. The Sam Rayburn Tollway and DART connections also make commuting to Plano, Frisco, and DFW Airport convenient.',
  },
  {
    q: 'Is now a good time to buy a home in McKinney?',
    a: 'The right time depends on your personal goals, financing, and the specific neighborhood — McKinney is a collection of distinct micro-markets, and conditions in Stonebridge Ranch can differ from Downtown or Craig Ranch. The best first step is a no-pressure conversation about your timeline and budget, plus a current neighborhood market report.',
  },
];
